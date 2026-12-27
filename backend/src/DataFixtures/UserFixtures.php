<?php

namespace App\DataFixtures;

use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class UserFixtures extends Fixture
{
    public function __construct(
        private readonly UserPasswordHasherInterface
        $passwordHasher
    ) {
    }

    const USERS = [
        [
            'name' =>'Sergay', 
            'email' => 'user@gmail.com', 
            'password' => 12345678, 
            'phone' => '+70000000000',
            'roles' => ['USER_ROLE'],
        ],[
            'name' =>'Oleg', 
            'email' => 'supplier@gmail.com', 
            'password' => 12345678, 
            'phone' => '+70000000000',
            'roles' => ['SUPPLIER_ROLE'],
        ],[
            'name' =>'Vlad', 
            'email' => 'admin@gmail.com', 
            'password' => 12345678, 
            'phone' => '+70000000000',
            'roles' => ['ADMIN_ROLE'],
        ]
    ];

    public function load(ObjectManager $manager): void
    {
        foreach(self::USERS as $data){
            $user = new User();
            $user->setName($data['name']);
            $user->setPhone($data['phone']);
            $user->setEmail($data['email']);
            $user->setPassword($this->passwordHasher->hashPassword($user, $data['password']));
            $user->setRoles($data['roles']);

            $manager->persist($user);
        }

        $manager->flush();

        echo "Создано " . count(self::USERS) . " пользователя!\n";
    }
}
