from rest_framework import serializers
from django.db import transaction
from .models import (
    User, Category, Product, Order, OrderItem, Review
)

from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
  class Meta:
    model = User
    fields = ['id', 'username', 'email', 'phone', 'first_name', 
              'last_name', 'created_at', 'updated_at']
    read_only_fields = ['id', 'created_at', 'updated_at']


class UserCreateSerializer(serializers.ModelSerializer):
  password = serializers.CharField(write_only=True, min_length=6)
  class Meta:
    model = User
    fields = ['id', 'username', 'email', 'phone', 'first_name', 
              'last_name', 'password', 'created_at', 'updated_at']
    read_only_fields = ['id', 'created_at', 'updated_at']
    extra_kwargs = {
        'password': {'write_only': True}
    }
  def create(self, validated_data):
    password = validated_data.pop('password')
    user = User(**validated_data)
    user.set_password(password)
    user.save()
    return user


class CategorySerializer(serializers.ModelSerializer):
  product_count = serializers.IntegerField(read_only=True)
  class Meta:
    model = Category
    fields = ['id', 'name', 'description', 'created_at', 
              'updated_at', 'product_count']
    read_only_fields = ['id', 'created_at', 'updated_at']


class ProductSerializer(serializers.ModelSerializer):
  categories = serializers.PrimaryKeyRelatedField(
    queryset=Category.objects.all(),
    many=True
  )
  categories_detail = CategorySerializer(
    source='categories', 
    many=True, 
    read_only=True
  )
  average_rating = serializers.FloatField(read_only=True)
  reviews_count = serializers.IntegerField(read_only=True)
  class Meta:
    model = Product
    fields = [
      'id', 'name', 'description', 'sku', 'price', 
      'stock_quantity', 'is_active', 'categories', 
      'categories_detail', 'average_rating', 'reviews_count',
      'created_at', 'updated_at'
    ]
    read_only_fields = ['id', 'created_at', 'updated_at']
  def validate_price(self, value):
    if value < 0:
      raise serializers.ValidationError('Price cannot be negative')
    return value
  def validate_stock_quantity(self, value):
    if value < 0:
      raise serializers.ValidationError('Stock quantity cannot be negative')
    return value


class OrderItemSerializer(serializers.ModelSerializer):
  product_name = serializers.CharField(source='product.name', read_only=True)
  product_sku = serializers.CharField(source='product.sku', read_only=True)
  class Meta:
    model = OrderItem
    fields = ['id', 'product', 'product_name', 'product_sku', 
              'quantity', 'unit_price', 'created_at', 'updated_at']
    read_only_fields = ['id', 'created_at', 'updated_at']


class OrderSerializer(serializers.ModelSerializer):
  items = OrderItemSerializer(many=True, read_only=True)
  user_email = serializers.CharField(source='user.email', read_only=True)
  user_username = serializers.CharField(source='user.username', read_only=True)
  class Meta:
    model = Order
    fields = [
        'id', 'user', 'user_email', 'user_username', 'status', 
        'total_price', 'shipping_address', 'items', 
        'created_at', 'updated_at'
    ]
    read_only_fields = ['id', 'created_at', 'updated_at']


class OrderCreateSerializer(serializers.ModelSerializer):
  items = OrderItemSerializer(many=True)
  class Meta:
    model = Order
    fields = ['id', 'user', 'status', 'total_price', 
              'shipping_address', 'items', 'created_at', 'updated_at']
    read_only_fields = ['id', 'created_at', 'updated_at']
  def validate_items(self, value):
    if not value:
      raise serializers.ValidationError('Order must have at least one item')
    return value
  
  def create(self, validated_data):
    items_data = validated_data.pop('items')
    with transaction.atomic():
      order = Order.objects.create(**validated_data)
      total = 0
      for item_data in items_data:
        product = item_data['product']
        quantity = item_data['quantity']
        unit_price = product.price
        if product.stock_quantity < quantity:
          raise serializers.ValidationError(
            f'Insufficient stock for product {product.name}'
          )
        product.stock_quantity -= quantity
        product.save()
        item = OrderItem.objects.create(
          order=order,
          product=product,
          quantity=quantity,
          unit_price=unit_price
        )
        total += unit_price * quantity
      order.total_price = total # type: ignore
      order.save()
    return order


class ReviewSerializer(serializers.ModelSerializer):
  user_name = serializers.CharField(source='user.username', read_only=True)
  product_name = serializers.CharField(source='product.name', read_only=True)
  class Meta:
    model = Review
    fields = ['id', 'user', 'user_name', 'product', 'product_name', 
              'rating', 'content', 'created_at', 'updated_at']
    read_only_fields = ['id', 'created_at', 'updated_at']
  def validate_rating(self, value):
    if value < 1 or value > 5:
        raise serializers.ValidationError('Rating must be between 1 and 5')
    return value