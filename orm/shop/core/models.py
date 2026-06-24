from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class BaseModel(models.Model):
  id = models.UUIDField(
    primary_key=True,
    default=uuid.uuid4,
    editable=False
  )
  created_at = models.DateTimeField(
    auto_now_add=True
  )
  updated_at = models.DateTimeField(
    auto_now=True
  )
  class Meta:
    abstract = True
  
class User(AbstractUser):
  id = models.UUIDField(
    primary_key=True,
    default=uuid.uuid4,
    editable=False
  )
  phone = models.CharField(
    max_length=20,
    blank=True
  )
  created_at = models.DateTimeField(
    auto_now_add=True
  )
  updated_at = models.DateTimeField(
    auto_now=True
  )

class Category(BaseModel):
  name = models.CharField(
    max_length=255,
    unique=True,
    db_index=True
  )
  description = models.TextField(
    blank=True
  )

class Product(BaseModel):
  name = models.CharField(
    max_length=255,
    db_index=True
  )
  description = models.TextField()
  sku = models.CharField(
    max_length=100,
    unique=True,
    db_index=True
  )
  price = models.DecimalField(
    max_digits=12,
    decimal_places=2
  )
  stock_quantity = models.PositiveIntegerField()
  is_active = models.BooleanField(
    default=True
  )
  categories = models.ManyToManyField(
    Category,
    related_name='products'
  )
  class Meta(BaseModel.Meta):
    indexes = [
      models.Index(fields=['name']),
      models.Index(fields=['price']),
    ]

class Order(BaseModel):
  class Status(models.TextChoices):
    CREATED = 'CREATED'
    PAID = 'PAID'
    SHIPPED = 'SHIPPED'
    DELIVERED = 'DELIVERED'
    CANCELLED = 'CANCELLED'
  user = models.ForeignKey(
    User,
    on_delete=models.CASCADE,
    related_name='orders'
  )
  status = models.CharField(
    max_length=20,
    choices=Status.choices,
    default=Status.CREATED,
    db_index=True
  )
  total_price = models.DecimalField(
    max_digits=12,
    decimal_places=2,
    default=None,
  )
  shipping_address = models.TextField()

class OrderItem(BaseModel):
  order = models.ForeignKey(
    Order,
    on_delete=models.CASCADE,
    related_name='items'
  )
  product = models.ForeignKey(
    Product,
    on_delete=models.PROTECT
  )
  quantity = models.PositiveIntegerField()
  unit_price = models.DecimalField(
    max_digits=12,
    decimal_places=2
  )

class Review(BaseModel):
  user = models.ForeignKey(
    User,
    on_delete=models.CASCADE,
    related_name='reviews'
  )
  product = models.ForeignKey(
    Product,
    on_delete=models.CASCADE,
    related_name='reviews'
  )
  rating = models.PositiveSmallIntegerField()
  content = models.TextField()
  class Meta(BaseModel.Meta):
    indexes = [
      models.Index(fields=['product']),
      models.Index(fields=['user']),
    ]