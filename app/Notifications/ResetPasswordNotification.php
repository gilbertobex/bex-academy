<?php

namespace App\Notifications;

use Illuminate\Auth\Notifications\ResetPassword as BaseResetPassword;
use Illuminate\Notifications\Messages\MailMessage;

class ResetPasswordNotification extends BaseResetPassword
{
    /**
     * Build the mail representation of the notification.
     */
    public function toMail($notifiable): MailMessage
    {
        $url = $this->resetUrl($notifiable);
        $expireMinutes = config('auth.passwords.'.config('auth.defaults.passwords').'.expire');

        return (new MailMessage)
            ->subject('Restablecer contraseña — BEX Academy')
            ->greeting('¡Hola, '.$notifiable->name.'!')
            ->line('Recibimos una solicitud para restablecer la contraseña de tu cuenta en BEX Academy.')
            ->action('Restablecer contraseña', $url)
            ->line("Este enlace de restablecimiento expirará en {$expireMinutes} minutos.")
            ->line('Si no solicitaste el restablecimiento de tu contraseña, puedes ignorar este correo de forma segura.')
            ->salutation('Saludos, el equipo de BEX Academy');
    }
}
