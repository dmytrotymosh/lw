from django.shortcuts import get_object_or_404, render, redirect
from django.http import HttpRequest, HttpResponse
from django.contrib.auth.views import LoginView
from django.urls import reverse

from .forms import RegisterForm

class CustomLoginView(LoginView):
	def get_success_url(self):
		if self.request.user.role == self.request.user.Role.ADMIN: # type: ignore
			return reverse('categories')
		return reverse('guests')

def register(request: HttpRequest) -> HttpResponse:
	if request.method == 'POST':
		form = RegisterForm(request.POST)
		if form.is_valid():
				form.save()
				return redirect('/login/')
	else:
		form = RegisterForm()
	return render(
		request,
		'register.html',
		{
				'form': form
		}
	)