from django.contrib import admin
from django.urls import path
from django.contrib.auth import views as auth_views
from django.views.generic import RedirectView

from core import views as core_views
from core.category import views as category_views
from core.room import views as room_views
from core.guest import views as guest_views
from core.event import views as event_views
from core.booking import views as booking_views

urlpatterns = [
	path('admin/', admin.site.urls),
  path('', RedirectView.as_view(url='/login/', permanent=False)),

	path('events/', event_views.get_events),
  path('events/delete/<int:id>/', event_views.delete_event),

  path('bookings/', booking_views.get_bookings),
  path('bookings/delete/<int:id>/', booking_views.delete_booking),
  path('bookings/update/<int:id>/', booking_views.update_booking),
  
	path('register/', core_views.register, name='register'),
  path('login/', core_views.CustomLoginView.as_view(template_name='login.html')),
	path('logout/', auth_views.LogoutView.as_view(), name='logout'),

  path('categories/', category_views.get_categories, name='categories'),
  path('categories/update/<int:id>/', category_views.update_category),
  path('categories/delete/<int:id>/', category_views.delete_category),

  path('guests/', guest_views.get_guests, name='guests'),
  path('guests/delete/<int:id>/', guest_views.delete_guest),
	path('guests/update/<int:id>/', guest_views.update_guest),

  path('rooms/', room_views.get_rooms),
	path('rooms/delete/<int:id>/', room_views.delete_room),
	path('rooms/update/<int:id>/', room_views.update_room),
]
