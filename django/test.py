import requests

text = requests.get('https://ubilling.net.ua/aerialalerts/')
print(text.json()['states']['Сумська область'])