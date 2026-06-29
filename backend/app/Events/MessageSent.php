<?php

namespace App\Events;

use App\Models\Message;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class MessageSent implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        $this->message = $message;
    }

    /**
     * Channel broadcast
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel(
                'chat.' . $this->message->receiver_id
            )
        ];
    }

    /**
     * Tên event
     */
    public function broadcastAs(): string
    {
        return 'message.sent';
    }

    /**
     * Dữ liệu gửi sang frontend
     */
    public function broadcastWith(): array
    {
        return [
            'message' => [
                'id' => $this->message->id,
                'sender_id' => $this->message->sender_id,
                'receiver_id' => $this->message->receiver_id,
                'message' => $this->message->message,
                'created_at' => $this->message->created_at,
                'updated_at' => $this->message->updated_at,
            ]
        ];
    }
}