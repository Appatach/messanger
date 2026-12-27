<?php
namespace App\Controller;

use App\Entity\RefreshToken;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class RefreshTokenController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly JWTTokenManagerInterface $jwtManager,
        private readonly int $refreshTokenTtl = 604800
    ){
    }

    #[Route('/api/auth/refresh', name: 'api_auth_refresh', methods: ['POST'])]
    public function refresh(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if(!isset($data['refresh_token'])){
            return $this->json(
                ['error' => 'Поле refresh_token обязательно'],
                Response::HTTP_BAD_REQUEST
            );
        }

        $refreshToken = $entityManager->getRepository(RefreshToken::Class)
                        ->findOneBy(['refreshToken' => $data['refresh_token']]);
        
        if(!$refreshToken){
            return $this->json(
                ['error' => 'Refresh-токен не найден'],
                Reponse::HTTP_UNAUTHORIZED
            );
        }

        if($refreshToken->getValid() < new \DateTimeImmutable()){
            $this->entityManager->remove($refreshToken);
            $this->entityManager->flush();

            return $this->json(
                ['error' => 'Refresh-токен истёк'],
                Response::HTTP_UNAUTHORIZED
            );
        }

        $userRepository = $this->entityManager->getRepository(\App\Entity\User::class);
        $user = $userRepository->findOneBy(['email' => $refreshToken->getUserName()]);

        if(!$user){
            return $this->json(
                ['error' => 'Пользователь не найден'],
                Response::HTTP_UNAUTHORIZED
            );
        }

        $newToken = $jwtManager->create($user);

        $newRefreshToken = new RefreshToken();
        $newRefreshToken->setUsername($user->getUserIdentifier());
        $newRefreshToken->setRefreshToken(bin2hex(random_bytes(64)));
        $newRefreshToken->setValid(new \DateTimeImmutable()->modify("+{$this->refreshTokenTtl} seconds"));

        $this->entityManager->persist($newRefreshToken);

        $this->entityManager->remove($refreshToken);
        $this->entityManager->flush();

        return $this->json([
            'token' => $newToken,
            'refresh_token' => $newRefreshToken->getRefreshToken()
        ]);
    }
}