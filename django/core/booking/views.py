from django.http import HttpRequest, HttpResponse, HttpResponseRedirect
from django.shortcuts import redirect, render, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.db.models import Count, Q, QuerySet, F
from typing import Optional

from datetime import date, datetime

from .model import Booking
from .form import BookingForm
from core.category.model import RoomCategory
from core.room.model import Room
from core.guest.model import Guest

@login_required
def delete_booking(request: HttpRequest, id: int) -> HttpResponseRedirect:
	if request.method == 'POST':
		booking = Booking.objects.get(id=id)
		booking.delete()
	return redirect('/bookings/')

@login_required
def get_bookings(request: HttpRequest) -> HttpResponse:
  bookings = Booking.objects.all()
  available_rooms = None
  error_message = None
  if request.method == 'POST':
    form = BookingForm(request.POST)
    action = request.POST.get('action')
    category = request.POST.get('category')
    start_date = request.POST.get('start_date')
    end_date = request.POST.get('end_date')
    date_format = "%Y-%m-%d"
    start_date_obj = datetime.strptime(start_date, date_format).date() # type: ignore
    end_date_obj = datetime.strptime(end_date, date_format).date() # type: ignore
    if start_date_obj > end_date_obj:
      error_message = 'Дата заїзду не може бути пізнішою за дату виїзду'
      return render(request, 'booking/bookings.html', {
        'form': form,
        'bookings': bookings,
        'available_rooms': available_rooms,
        'error_message': error_message,
      })
    category_obj = None
    if category:
        category_obj = RoomCategory.objects.get(id=category)
    if action == 'search':
      available_rooms = get_available_rooms(
        start_date=start_date_obj,
        end_date=end_date_obj,
        category=category_obj
      )
      if len(available_rooms) == 0:
        error_message = 'Немає доступних кімнат на вказаний період'
      form.fields['room'].queryset = available_rooms # type: ignore
    elif action == 'create':
      room_id = request.POST.get('room')
      if not room_id:
        error_message = 'Будь ласка, оберіть кімнату'
        return render(request, 'booking/bookings.html', {
          'form': form,
          'bookings': bookings,
          'available_rooms': available_rooms,
          'error_message': error_message,
        })
      available_rooms = get_available_rooms(
        start_date=start_date_obj,
        end_date=end_date_obj,
        category=category_obj
      )
      form.fields["room"].queryset = available_rooms # type: ignore
      if form.is_valid():
        guest = form.cleaned_data['guest']
        if has_active_booking_in_period(guest, start_date_obj, end_date_obj):
          error_message = 'Гість вже має активне бронювання на вказаний період'
          available_rooms = get_available_rooms(
            start_date=start_date_obj,
            end_date=end_date_obj,
            category=category_obj
          )
          form.fields["room"].queryset = available_rooms # type: ignore
          return render(request, 'booking/bookings.html', {
            'form': form,
            'bookings': bookings,
            'available_rooms': available_rooms,
            'error_message': error_message,
          })
        room = form.cleaned_data['room']
        print('Creating a booking...')
        Booking.objects.create(
          room=room,
          guest=guest,
          status=Booking.Status.BOOKED,
          start_date=form.cleaned_data['start_date'],
          end_date=form.cleaned_data['end_date'],
        )
        return redirect('/bookings/')
      else:
        print(form.errors)
        available_rooms = get_available_rooms(
          start_date=start_date_obj,
          end_date=end_date_obj,
          category=category_obj
        )
        form.fields["room"].queryset = available_rooms  # type: ignore
  else:
    form = BookingForm()
  return render(request, 'booking/bookings.html', {
    'form': form,
    'bookings': bookings,
    'available_rooms': available_rooms,
    'error_message': error_message,
  })

@login_required
def update_booking(request: HttpRequest, id: int) -> HttpResponse:
  booking = get_object_or_404(Booking, id=id)
  if request.method == 'POST':
    form = BookingForm(request.POST)
    start_date = request.POST.get('start_date')
    end_date = request.POST.get('end_date')
    date_format = '%Y-%m-%d'
    start_date_obj = datetime.strptime(start_date, date_format).date()  # type: ignore
    end_date_obj = datetime.strptime(end_date, date_format).date()  # type: ignore
    available_rooms = get_available_rooms(
      start_date=start_date_obj,
      end_date=end_date_obj,
      category=booking.room.category,
    )
    available_rooms = available_rooms | Room.objects.filter(id=booking.room.id) # type: ignore
    form.fields['room'].queryset = available_rooms # type: ignore
    if start_date_obj > end_date_obj:
      return render(
        request,
        'booking/update_booking.html',
        {
          'form': form,
          'error_message': 'Дата заїзду не може бути пізнішою за дату виїзду',
          'id': id,
        },
      )
    if form.is_valid():
      booking.room = form.cleaned_data['room']
      booking.guest = form.cleaned_data['guest']
      booking.status = form.cleaned_data['status']
      booking.start_date = form.cleaned_data['start_date']
      booking.end_date = form.cleaned_data['end_date']
      booking.save()
      return redirect('/bookings/')
    return render(
      request,
      'booking/update_booking.html',
      {
        'form': form,
        'error_message': 'Перевірте правильність заповнення форми',
        'id': id,
      },
    )
  else:
    available_rooms = get_available_rooms(
      start_date=booking.start_date,
      end_date=booking.end_date,
      category=booking.room.category
    )
    available_rooms = available_rooms | Room.objects.filter(id=booking.room.id) # type: ignore
    form = BookingForm(initial={
      'room': booking.room,
      'guest': booking.guest,
      'status': booking.status,
      'start_date': booking.start_date,
      'end_date': booking.end_date,
    })
    form.fields['room'].queryset = available_rooms # type: ignore
  return render(request, 'booking/update_booking.html', {
    'form': form,
    'id': id,
  })

def has_active_booking_in_period(
	guest: Guest, 
	start_date: date, 
	end_date: date
) -> bool:
	overlapping_bookings = Booking.objects.filter(
		guest=guest,
		status__in=[Booking.Status.BOOKED, Booking.Status.CHECKED_IN],
		start_date__lt=end_date,
		end_date__gt=start_date
	)
	return overlapping_bookings.exists()


def get_available_rooms(
  start_date: date, 
  end_date: date, 
  category: Optional[RoomCategory] = None
) -> QuerySet[Room]:
  rooms_qs = Room.objects.all()
  if category is not None:
    rooms_qs = rooms_qs.filter(category=category)
  rooms_with_booking_count = rooms_qs.annotate(
    booking_count=Count(
      'booking',
      filter=Q(
        booking__start_date__lt=end_date,
        booking__end_date__gt=start_date
      )
    )
  )
  return rooms_with_booking_count.filter(
    booking_count__lt=F("category__capacity")
  )