from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Cart, CartItem
from .serializers import (
    CartSerializer,
    AddToCartSerializer,
    UpdateCartItemSerializer
)


class CartAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get_cart(self, user):

        Cart.objects.get_or_create(user=user)

        return Cart.objects.prefetch_related(
            "items__product"
        ).get(user=user)

    def get(self, request):

        cart = self.get_cart(request.user)

        return Response(
            CartSerializer(cart).data
        )


class AddToCartAPIView(CartAPIView):

    @transaction.atomic
    def post(self, request):

        serializer = AddToCartSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        product = serializer.product
        quantity = serializer.validated_data["quantity"]

        cart = self.get_cart(request.user)

        item = CartItem.objects.filter(
            cart=cart,
            product=product
        ).first()

        current_quantity = item.quantity if item else 0
        new_quantity = current_quantity + quantity

        if new_quantity > product.stock:
            return Response(
                {
                    "error": (
                        f"Only {product.stock} items available."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if item:
            item.quantity = new_quantity
            item.save()
        else:
            CartItem.objects.create(
                cart=cart,
                product=product,
                quantity=quantity
            )

        return Response(
            {
                "message": "Product added to cart.",
                "cart": CartSerializer(cart).data
            },
            status=status.HTTP_200_OK
        )


class UpdateCartItemAPIView(CartAPIView):

    def patch(self, request, item_id):

        cart = self.get_cart(request.user)

        item = get_object_or_404(
            CartItem,
            id=item_id,
            cart=cart
        )

        serializer = UpdateCartItemSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        quantity = serializer.validated_data["quantity"]

        if quantity > item.product.stock:
            return Response(
                {
                    "error": (
                        f"Only {item.product.stock} items available."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        item.quantity = quantity
        item.save()

        return Response(
            {
                "message": "Cart updated successfully.",
                "cart": CartSerializer(cart).data
            }
        )


class RemoveCartItemAPIView(CartAPIView):

    def delete(self, request, item_id):

        cart = self.get_cart(request.user)

        item = get_object_or_404(
            CartItem,
            id=item_id,
            cart=cart
        )

        item.delete()

        return Response(
            {
                "message": "Product removed from cart.",
                "cart": CartSerializer(cart).data
            }
        )


class ClearCartAPIView(CartAPIView):

    def delete(self, request):

        cart = self.get_cart(request.user)

        cart.items.all().delete()

        return Response(
            {
                "message": "Cart cleared successfully.",
                "cart": CartSerializer(cart).data
            }
        )