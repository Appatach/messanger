FROM php:8.4-fpm

ARG USER_ID=1000
ARG GROUP_ID=1000

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libpq-dev \
    libicu-dev \
    libzip-dev \
    zip \
    libpng-dev \
    libjpeg-dev \
    && rm -rf /var/lib/apt/lists/*

    RUN docker-php-ext-configure gd --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
    pdo_pgsql \
    intl \
    zip \
    opcache \
    gd

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

RUN groupadd -g ${GROUP_ID} app && \
    useradd -u ${USER_ID} -g app -m app

WORKDIR /var/www

RUN chown -R app:app /var/www

USER app

COPY --chown=app:app php.ini /usr/local/etc/php/conf.d/custom.ini
COPY --chown=app:app www.conf /usr/local/etc/php-fpm.d/www.conf

RUN mkdir -p /var/www/var/uploads /var/www/var/cache /var/www/var/log \
    && chmod -R 777 /var/www/var