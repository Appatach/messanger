<?php
namespace App\DTO;

use Symfony\Component\Validator\Constraints as Assert;

class CheckCreateUser
{
    #[Assert\NotBlank(message: 'Имя не может быть пустым')]
    #[Assert\Length(min: 2, max: 255,
    minMessage: 'Имя должно содержать больше 2-х символов')]
    public ?string $name = null;

    #[Assert\Regex(
        pattern: '/^\+?\d{10,15}$/',
        message: 'Не верный формат номера. Пример: +79060000000'
    )]
    public ?string $phone = null;

    #[Assert\NotBlank(message: 'Почта не может быть пустой')]
    #[Assert\Email(message: 'Не верный формат почты. Пример: ###@mail.###')]
    public ?string $email = null;

    #[Assert\NotBlank(message: 'Пароль не должен быть пустым')]
    #[Assert\Length(
        min: 8, max: 255,
        minMessage: 'Пароль должен содержать минимум 8 символов'
    )]
    public ?string $password = null;
}