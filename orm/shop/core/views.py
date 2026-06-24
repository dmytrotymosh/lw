from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db.models import Count, Avg, Q
from .models import User, Category, Product, Order, OrderItem, Review
from .serializers import (
    UserSerializer, CategorySerializer, ProductSerializer,
    OrderSerializer, OrderCreateSerializer, ReviewSerializer,
    UserCreateSerializer
)

class UserViewSet(viewsets.ModelViewSet):
  queryset = User.objects.all()
  @property
  def serializer_class(self):
    if self.action == 'create':
      return UserCreateSerializer
    return UserSerializer
  def get_permissions(self):
    if self.action == 'create':
      return [AllowAny()]
    return [IsAuthenticated()]
  def get_queryset(self):
    return super().get_queryset().only(
      'id', 'username', 'email', 'phone', 'first_name', 
      'last_name', 'created_at', 'updated_at'
    )
  def perform_create(self, serializer):
    user = serializer.save()

class CategoryViewSet(viewsets.ModelViewSet):
  queryset = Category.objects.all()
  serializer_class = CategorySerializer
  permission_classes = [IsAuthenticated]
  def get_queryset(self):
    return super().get_queryset().annotate(
      product_count=Count('products')
    ).only('id', 'name', 'description', 'created_at', 'updated_at')

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        queryset = super().get_queryset()
        # EAGER LOADING: предварительная загрузка связанных данных
        queryset = queryset.select_related()  # Нет ForeignKey, но оставляем для консистентности
        queryset = queryset.prefetch_related('categories')  # ManyToMany
        # Добавляем агрегированные данные
        queryset = queryset.annotate(
            average_rating=Avg('reviews__rating'),
            reviews_count=Count('reviews', distinct=True)
        )
        # Оптимизация: выбираем только нужные поля
        queryset = queryset.only(
            'id', 'name', 'description', 'sku', 'price', 
            'stock_quantity', 'is_active', 'created_at', 'updated_at'
        )
        return queryset
    @action(detail=True, methods=['get'])
    def reviews(self, request, pk=None):
        """Получить все отзывы для продукта с префетчем"""
        product = self.get_object()
        reviews = product.reviews.select_related('user').only(
            'id', 'user__username', 'rating', 'content', 'created_at'
        )
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)
    @action(detail=True, methods=['post'])
    def update_stock(self, request, pk=None):
        """Обновление количества товара"""
        product = self.get_object()
        quantity = request.data.get('quantity')
        if quantity is None:
            return Response(
                {'error': 'Quantity is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            quantity = int(quantity)
            if quantity < 0:
                raise ValueError
            product.stock_quantity = quantity
            product.save()
            return Response({'status': 'stock updated'})
        except ValueError:
            return Response(
                {'error': 'Quantity must be a non-negative integer'},
                status=status.HTTP_400_BAD_REQUEST
            )


class OrderViewSet(viewsets.ModelViewSet):
    """ViewSet для Order с ForeignKey связями"""
    queryset = Order.objects.all()
    permission_classes = [IsAuthenticated]
    @property
    def serializer_class(self):
        """Динамическое определение сериализатора"""
        if self.action == 'create':
            return OrderCreateSerializer
        return OrderSerializer
    def get_queryset(self):
        queryset = super().get_queryset()
        # EAGER LOADING: предварительная загрузка всех связанных данных
        queryset = queryset.select_related('user').only(
            'id', 'user__id', 'user__username', 'user__email',
            'status', 'total_price', 'shipping_address',
            'created_at', 'updated_at'
        )
        # Предварительная загрузка элементов заказа и связанных продуктов
        queryset = queryset.prefetch_related(
            'items',
            'items__product'
        )
        # Фильтрация по статусу (если указано)
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        # Фильтрация по пользователю (если указано)
        user_id = self.request.query_params.get('user_id')
        if user_id:
            queryset = queryset.filter(user_id=user_id)
        return queryset
    def create(self, request, *args, **kwargs):
        """Создание заказа с валидацией и оптимизацией"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            serializer.data, 
            status=status.HTTP_201_CREATED, 
            headers=headers
        )
    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        """Обновление статуса заказа"""
        order = self.get_object()
        new_status = request.data.get('status')
        if new_status not in Order.Status.values:
            return Response(
                {'error': 'Invalid status'},
                status=status.HTTP_400_BAD_REQUEST
            )
        order.status = new_status
        order.save()
        return Response({'status': 'updated'})


class ReviewViewSet(viewsets.ModelViewSet):
    """ViewSet для Review с ForeignKey связями"""
    queryset = Review.objects.all()
    permission_classes = [IsAuthenticated]
    serializer_class = ReviewSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        
        # EAGER LOADING: предварительная загрузка связанных данных
        queryset = queryset.select_related('user', 'product').only(
            'id', 'user__id', 'user__username', 
            'product__id', 'product__name',
            'rating', 'content', 'created_at', 'updated_at'
        )
        
        # Фильтрация по продукту
        product_id = self.request.query_params.get('product_id')
        if product_id:
            queryset = queryset.filter(product_id=product_id)
        
        # Фильтрация по пользователю
        user_id = self.request.query_params.get('user_id')
        if user_id:
            queryset = queryset.filter(user_id=user_id)
        
        # Фильтрация по рейтингу
        rating = self.request.query_params.get('rating')
        if rating:
            queryset = queryset.filter(rating=rating)
        
        return queryset
    
    def perform_create(self, serializer):
        """Создание отзыва с проверкой"""
        serializer.save()
        
        # Можно добавить логику обновления рейтинга продукта
        product = serializer.validated_data['product']
        # Здесь можно добавить пересчет среднего рейтинга продукта