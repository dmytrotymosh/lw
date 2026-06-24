from django.http import HttpRequest, HttpResponse, HttpResponseRedirect
from django.shortcuts import redirect, render, get_object_or_404
from django.contrib.auth.decorators import login_required

from .model import RoomCategory
from .form import RoomCategoryForm

@login_required
def get_categories(request: HttpRequest) -> HttpResponse:
	room_categories = RoomCategory.objects.all()
	if request.method == 'POST':
		form = RoomCategoryForm(request.POST)
		if form.is_valid():
			RoomCategory.objects.create(
				name=form.cleaned_data['name'],
        price_per_day=form.cleaned_data['price_per_day'],
				capacity=form.cleaned_data['capacity'],
			)
			return redirect('/categories/')
	else:
		form = RoomCategoryForm()
	return render(request, 'category/categories.html', {
		'form': form,
		'categories': room_categories,
	})

@login_required
def update_category(request: HttpRequest, id: int) -> HttpResponse:
	category = get_object_or_404(RoomCategory, id=id)
	if request.method == 'GET':
		form = RoomCategoryForm(initial={
				'name': category.name,
				'capacity': category.capacity,
				'price_per_day': category.price_per_day,
		})
	else:
		form = RoomCategoryForm(request.POST)
		if form.is_valid():
			category.name = form.cleaned_data['name']
			category.capacity = form.cleaned_data['capacity']
			category.price_per_day = form.cleaned_data['price_per_day']
			category.save()
			return redirect('/categories/')
	return render(request, 'category/update_category.html', {
		'form': form,
		'id': id
	})

@login_required
def delete_category(request: HttpRequest, id: int) -> HttpResponseRedirect:
	if request.method == 'POST':
		room = RoomCategory.objects.get(id=id)
		room.delete()
	return redirect('/categories/')