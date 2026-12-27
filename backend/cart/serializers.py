from rest_framework import serializers
from products.models import Product
from .models import Cart, CartItem


class CartItemSerializer(serializers.ModelSerializer):

    product_id = serializers.IntegerField(
        source="product.id",
        read_only=True
    )

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    price = serializers.DecimalField(
        source="product.price",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    image = serializers.SerializerMethodField()

    subtotal = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = CartItem
        fields = [
            "id",
            "product_id",
            "product_name",
            "price",
            "image",
            "quantity",
            "subtotal",
            "added_at"
        ]

    def get_image(self, obj):
        if obj.product.image:
            return obj.product.image.url
        return None


class CartSerializer(serializers.ModelSerializer):

    items = CartItemSerializer(
        many=True,
        read_only=True
    )

    total_items = serializers.IntegerField(read_only=True)

    total_price = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = Cart
        fields = [
            "id",
            "items",
            "total_items",
            "total_price",
            "created_at",
            "updated_at"
        ]


class AddToCartSerializer(serializers.Serializer):

    product_id = serializers.IntegerField(min_value=1)

    quantity = serializers.IntegerField(
        min_value=1,
        default=1
    )

    def validate_product_id(self, value):

        try:
            product = Product.objects.get(
                id=value,
                is_available=True
            )
        except Product.DoesNotExist:
            raise serializers.ValidationError(
                "Product not found or unavailable."
            )

        self.product = product
        return value


class UpdateCartItemSerializer(serializers.Serializer):

    quantity = serializers.IntegerField(min_value=1)