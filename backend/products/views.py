from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework import filters
from rest_framework.permissions import AllowAny
from .models import *

from .serializers import *

class CategoryListView(generics.ListAPIView):
    queryset=Category.objects.all()
    serializer_class=CategorySerializer
    permission_classes=[AllowAny]
    pagination_class=None

class ProductListView(generics.ListAPIView):
    serializer_class=ProductSerializer
    permission_classes=[AllowAny]
    filter_backends=[
        filters.SearchFilter,
        filters.OrderingFilter,
    ]
    search_fields=['price','name','created_at']
    ordering=['created_at']
    def get_queryset(self):
        queryset=Product.objects.filter(is_available=True,stock__gt=0)
        category=self.request.query_params.get('category')
        if category:
            queryset=queryset.filter(category_id=category)
        return queryset
class ProductDetailView(generics.RetrieveAPIView):
    serializer_class=ProductSerializer
    permission_classes=[AllowAny]
    def get_queryset(self):
        return Product.objects.filter(is_available=True,stock__gt=0).select_related('category')
    