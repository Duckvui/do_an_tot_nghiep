<?php

namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Events\MessageSent;
use App\Models\TaiKhoan;
class MessageController extends Controller
{
    public function send(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:tai_khoan,id',
            'message' => 'required'
        ]);

        $message = Message::create([
            'sender_id' => Auth::id(),
            'receiver_id' => $request->receiver_id,
            'message' => $request->message,
        ]);

        broadcast(
            new MessageSent($message)
        );
    

        return response()->json([
            'success' => true,
            'data' => $message
        ]);
    }

    public function getMessages($userId)
    {
        $currentUser = Auth::id();

        $messages = Message::where(function ($q) use ($currentUser, $userId) {

            $q->where('sender_id', $currentUser)
              ->where('receiver_id', $userId);

        })->orWhere(function ($q) use ($currentUser, $userId) {

            $q->where('sender_id', $userId)
              ->where('receiver_id', $currentUser);

        })
        ->orderBy('created_at')
        ->get();

        return response()->json($messages);
    }
   // MessageController.php

public function getChatUsers(Request $request)
{
    $userId = Auth::id();
    $keyword = $request->query('keyword');

    if ($keyword) {
        // Nếu có từ khóa, tìm kiếm trong danh sách người dùng
        return TaiKhoan::where('id', '!=', $userId)
            ->where('username', 'like', "%{$keyword}%")
            ->limit(20)
            ->get();
    }

    // Nếu không có từ khóa, trả về danh sách người đã từng nhắn tin
    $recentUsers = Message::where('sender_id', $userId)
        ->orWhere('receiver_id', $userId)
        ->orderByDesc('created_at')
        ->get()
        ->map(function ($msg) use ($userId) {
            return $msg->sender_id == $userId ? $msg->receiver_id : $msg->sender_id;
        })
        ->unique()
        ->toArray();

    return TaiKhoan::whereIn('id', $recentUsers)
        ->orderByRaw("FIELD(id, " . implode(',', $recentUsers) . ")")
        ->get();
}
public function searchUsers(Request $request)
{
    $keyword = $request->keyword;

    return TaiKhoan::where(
        'id',
        '!=',
        Auth::id()
    )
    ->where(
        'username',
        'like',
        "%{$keyword}%"
    )
    ->limit(20)
    ->get();
}
}