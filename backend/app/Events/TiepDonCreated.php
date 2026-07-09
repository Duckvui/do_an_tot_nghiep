<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class TiepDonCreated implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public function __construct()
    {
    }

    public function broadcastOn(): array
    {
        return [
            new Channel('tiep-don')
        ];
    }

    public function broadcastAs(): string
    {
        return 'tiep-don.created';
    }

    public function broadcastWith(): array
    {
        return [
            'success' => true
        ];
    }
    
}