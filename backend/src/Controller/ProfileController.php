<?php
namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;

class ProfileController extends AbstractController
{
    #[Route('/api/profile', name: 'api_profile', methods: ['GET'])]
    public function profile(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        if(!$user){
            return $this->json(
                ['error' => 'Пользователь не авторизован'],
                Reponse::HTTP_UNAUTHORIZED
            );
        }

        return $this->json([
                'id' => $user->getId(),
                'name' => $user->getName(),
                'phone' => $user->getPhone(),
                'email' => $user->getEmail(),
                'role' => $user->getRoles(),
                'active' => $user->isActive(),
                'avatar' => $user->getAvatar(),
                'createdAt' => $user->getCreatedAt()?->format('Y-m-d')
        ], Response::HTTP_OK);
    }

    #[Route('/api/profile', name: 'api_profile_update', methods: ['PATCH'])]
    public function update(
        Request $request, 
        EntityManagerInterface $em
    ) : JsonResponse {
        
    }

    #[Route('/api/profile/avatar', name: 'api_avatar', methods: ['POST'])]
    public function avatar(
        Request $request, 
        EntityManagerInterface $em
    ) : JsonResponse {
        $file = $request->files->get('avatar');
        if(!$file){
            return $this->json(
                ['error' => 'Файл не найден'],
                Response::HTTP_BAD_REQUEST
            );
        }

        $allowed= ['image/jpeg', 'image/png', 'image/webp'];
        if(!in_array($file->getMimeType(), $allowed, true)){
            return $this->json(
                ['error' => 'Только JPEG/PNG/WebP'], 
                Response::HTTP_BAD_REQUEST);
        }
        if($file->getSize() > 5 * 1024 * 1024){
            return $this->json(
                ['error' => 'Максимум 5мб'],
                Response::HTTP_BAD_REQUEST
            );
        }

        /** @var User $user */
        $user = $this->getUser();

        if($user->getAvatar()){
            $oldPath = $this->getParameter('kernel.project_dir') . '/public' . $user->getAvatar();
            if(is_file($oldPath)){
                @unlink($oldPath);
            }
        }

        $filename = sprintf('user-%d-%s.%s', $user->getId(), bin2hex(random_bytes(8)), $file->guessExtension());

        $uploadDir = $this->getParameter('kernel.project_dir') . '/public/uploads/avatars/';
        $file->move($uploadDir, $filename);

        $user->setAvatar('/uploads/avatars/' . $filename);
        $em->flush();

        return $this->json([
            'avatarUrl' => $user->getAvatar()
        ]);
    }


}