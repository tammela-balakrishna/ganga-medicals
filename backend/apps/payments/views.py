import razorpay
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
import hmac
import hashlib


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    raw_amount = request.data.get('amount')
    try:
        amount = int(float(raw_amount) * 100)  # rupees to paise
    except (TypeError, ValueError):
        return Response({'detail': 'A valid amount is required.'}, status=status.HTTP_400_BAD_REQUEST)

    if amount <= 0:
        return Response({'detail': 'Amount must be greater than zero.'}, status=status.HTTP_400_BAD_REQUEST)

    if not settings.RAZORPAY_KEY or not settings.RAZORPAY_SECRET:
        return Response({'detail': 'Razorpay credentials are not configured.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY, settings.RAZORPAY_SECRET))
    data = {
        'amount': amount,
        'currency': 'INR',
        'payment_capture': 1
    }
    order = client.order.create(data=data)
    return Response({'order': order})


@api_view(['POST'])
@permission_classes([AllowAny])
def verify_payment(request):
    # Expected: razorpay_order_id, razorpay_payment_id, razorpay_signature
    payload = request.data
    order_id = payload.get('razorpay_order_id')
    payment_id = payload.get('razorpay_payment_id')
    signature = payload.get('razorpay_signature')
    secret = settings.RAZORPAY_SECRET

    if not order_id or not payment_id or not signature:
        return Response({'detail': 'razorpay_order_id, razorpay_payment_id, and razorpay_signature are required.'}, status=status.HTTP_400_BAD_REQUEST)

    if not secret:
        return Response({'detail': 'Razorpay secret is not configured.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    msg = f"{order_id}|{payment_id}"
    generated_signature = hmac.new(secret.encode(), msg.encode(), hashlib.sha256).hexdigest()
    if hmac.compare_digest(generated_signature, signature):
        # Update order status in system as needed
        return Response({'status': 'verified'})
    return Response({'status': 'invalid'}, status=status.HTTP_400_BAD_REQUEST)
