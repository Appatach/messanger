.PHONY: up down restart build bash php cs-fix

up:
	docker compose up -d --build

down:
	docker compose down

restart:
	docker compose restart

build:
	docker compose build --no-cache

bash:
	docker compose exec php bash

php:
	docker compose exec php bash

db:
	docker compose exec database psql -U app -d helppoint