<?php
namespace App\EventListener;

use App\Entity\RefreshToken;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Event\AuthenticationSuccessEvent;
use Symfony\Component\Security\Core\User\UserInterface;

class AuthenticationSuccessListener
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly int $refreshTokenTtl = 604800
    ){
    }

    public function onAuthenticationSuccess(AuthenticationSuccessEvent $event): void
    {
        $user = $event->getUser();
        $data = $event->getData();

        if(!$user instanceof UserInterface){
            return;
        }

        $refreshToken = new RefreshToken();
        $refreshToken->setUsername($user->getUserIdentifier());
        $refreshToken->setRefreshToken(bin2hex(random_bytes(64)));
        $refreshToken->setValid(new \DateTimeImmutable()->modify("+{$this->refreshTokenTtl} seconds"));

        $this->entityManager->persist($refreshToken);
        $this->entityManager->flush();

        $data['refresh_token'] = $refreshToken->getRefreshToken();

        $event->setData($data);
    }
}