from rest_framework import serializers

from .models import *

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model=Category
        fields = [
            'id',
            'name',
            'description',
            'created_at',
        ]

class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )
    class Meta:

        model=Product
        fields=fields = [
                'id',
                'category',
                'category_name',
                'name',
                'description',
                'price',
                'image',
                'stock',
                'is_available',
                'created_at',
            ]