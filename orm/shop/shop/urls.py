from django.contrib import admin
from django.urls import path, include, re_path
from rest_framework.routers import DefaultRouter
from rest_framework import permissions

from core.views import (
	UserViewSet, CategoryViewSet, ProductViewSet,
	OrderViewSet, ReviewViewSet
)

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
	openapi.Info(
		title="API Documentation",
		default_version='v1',
		description="Документация API для интернет-магазина",
		terms_of_service="https://www.google.com/policies/terms/",
		contact=openapi.Contact(email="contact@shop.local"),
		license=openapi.License(name="BSD License"),
	),
	public=True,
	permission_classes=(permissions.AllowAny,),
	authentication_classes=[],
)

router = DefaultRouter()

router.register(r'users', UserViewSet, basename='user')
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'reviews', ReviewViewSet, basename='review')

urlpatterns = [
	path('admin/', admin.site.urls),
	path('api/token/', TokenObtainPairView.as_view()),
	path('api/token/refresh/', TokenRefreshView.as_view()),
	re_path(r'^swagger(?P<format>\.json|\.yaml)$', 
					schema_view.without_ui(cache_timeout=0), 
					name='schema-json'),
	re_path(r'^swagger/$', 
					schema_view.with_ui('swagger', cache_timeout=0), 
					name='schema-swagger-ui'),
	re_path(r'^redoc/$', 
					schema_view.with_ui('redoc', cache_timeout=0), 
					name='schema-redoc'),
	path('api/', include(router.urls)),
]