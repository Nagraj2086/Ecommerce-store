import re

from rest_framework import serializers

from .models import Order, OrderItem


class PlaceOrderSerializer(serializers.Serializer):

    full_name = serializers.CharField(
        max_length=150
    )

    email = serializers.EmailField()

    phone = serializers.CharField(
        max_length=15
    )

    address = serializers.CharField(
        max_length=500
    )

    city = serializers.CharField(
        max_length=100
    )

    state = serializers.CharField(
        max_length=100
    )

    postal_code = serializers.CharField(
        max_length=6,
        min_length=6
    )

    country = serializers.CharField(
        max_length=100,
        default="India"
    )

    payment_method = serializers.ChoiceField(
        choices=Order.PaymentMethod.choices,
        default=Order.PaymentMethod.COD
    )


    def validate_phone(self, value):

        if not re.fullmatch(r"[6-9][0-9]{9}", value):

            raise serializers.ValidationError(
                "Enter a valid 10-digit Indian mobile number."
            )

        return value


    def validate_postal_code(self, value):

        if not re.fullmatch(r"[0-9]{6}", value):

            raise serializers.ValidationError(
                "Enter a valid 6-digit PIN code."
            )

        return value


class OrderItemSerializer(serializers.ModelSerializer):

    product_id = serializers.IntegerField(
        read_only=True,
        allow_null=True
    )

    class Meta:

        model = OrderItem

        fields = [
            "id",
            "product_id",
            "product_name",
            "price",
            "quantity",
            "subtotal",
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    total_items = serializers.SerializerMethodField()


    class Meta:

        model = Order

        fields = [
            "id",
            "order_number",
            "full_name",
            "email",
            "phone",
            "address",
            "city",
            "state",
            "postal_code",
            "country",
            "total_amount",
            "total_items",
            "status",
            "payment_method",
            "payment_status",
            "created_at",
            "updated_at",
            "items",
        ]


    def get_total_items(self, obj):

        return sum(
            item.quantity
            for item in obj.items.all()
        )


class OrderListSerializer(serializers.ModelSerializer):

    total_items = serializers.SerializerMethodField()


    class Meta:

        model = Order

        fields = [
            "id",
            "order_number",
            "total_amount",
            "total_items",
            "status",
            "payment_status",
            "created_at",
        ]


    def get_total_items(self, obj):

        return sum(
            item.quantity
            for item in obj.items.all()
        )