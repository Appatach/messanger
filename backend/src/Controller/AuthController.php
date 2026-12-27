<?php
namespace App\Controller;

use App\Entity\User;
use App\Entity\RefreshToken;
use App\DTO\CheckCreateUser;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;

class AuthController extends AbstractController
{
    public function __construct(
        private readonly UserPasswordHasherInterface
        $passwordHasher
    ){
    }

    #[Route('/api/auth/register', name: 'api_auth_register', methods: ['POST'])]
    public function register(
        #[MapRequestPayload] CheckCreateUser $request,
        EntityManagerInterface $em,
        JWTTokenManagerInterface $jwtManager
    ): JsonResponse {
        $existing = $em->getRepository(User::class)
                    ->findOneBy(['email' => $request->email]);

        if($existing){
            return $this->json( 
                ['error' => 'Пользователь с такой почтой уже существует'], 
                Response::HTTP_CONFLICT
            );
        }

        $user = new User();
        $user->setName($request->name);
        $user->setPhone($request->phone);
        $user->setEmail($request->email);
        $user->setPassword(
            $this->passwordHasher
                 ->hashPassword($user, $request->password)
        );

        $em->persist($user);
        $em->flush();

        $token = $jwtManager->create($user);
        $refreshToken = new RefreshToken();
        $refreshToken->setUsername($user->getUserIdentifier());
        $refreshToken->setRefreshToken(bin2hex(random_bytes(64)));
        $refreshToken->setValid(new \DateTimeImmutable()->modify("+604800 seconds"));

        $em->persist($refreshToken);
        $em->flush();

        return $this->json([
            'token' => $token,
            'refresh_token' => $refreshToken->getRefreshToken(),
            'user' => [
                'id' => $user->getId(),
                'name' => $user->getName(),
                'phone' => $user->getPhone(),
                'email' => $user->getEmail(),
                'role' => $user->getRoles()
            ]
        ], Response::HTTP_CREATED);
    }
}