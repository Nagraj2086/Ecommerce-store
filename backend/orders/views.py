from django.shortcuts import get_object_or_404

from rest_framework import generics, status

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Order

from .serializers import (
    PlaceOrderSerializer,
    OrderSerializer,
    OrderListSerializer
)



class PlaceOrderAPIView(APIView):

    permission_classes = [IsAuthenticated]


    def post(self, request):

        serializer = PlaceOrderSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        order = place_order(
            user=request.user,
            shipping_data=serializer.validated_data
        )

        return Response(
            {
                "message": "Order placed successfully.",
                "order": OrderSerializer(order).data
            },
            status=status.HTTP_201_CREATED
        )


class OrderListAPIView(generics.ListAPIView):

    permission_classes = [IsAuthenticated]

    serializer_class = OrderListSerializer


    def get_queryset(self):

        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items")


class OrderDetailAPIView(generics.RetrieveAPIView):

    permission_classes = [IsAuthenticated]

    serializer_class = OrderSerializer

    lookup_field = "order_number"


    def get_queryset(self):

        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items")