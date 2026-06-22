<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\ChiDinh;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ChiDinhApiTest extends TestCase
{
    // Sử dụng RefreshDatabase để làm sạch data sau khi test xong (tùy chọn)
    // use RefreshDatabase;

    public function test_get_all_chi_dinh_api()
{
    // Sửa URL từ /api/chi-dinh/all thành /api/chi-dinh
    $response = $this->getJson('/api/chi-dinh');

    $response->assertStatus(200);
    $response->dump(); 
}

public function test_tiep_nhan_api()
{
    // Sửa postJson thành putJson cho khớp với Route::put
    $response = $this->putJson('/api/chi-dinh/tiep-nhan/1');

    // Lưu ý: Nếu database chưa có bản ghi ID = 1, nó sẽ trả về 404. 
    // Nếu muốn test thành công, hãy đảm bảo có data trong DB.
    $response->assertStatus(200);
}

public function test_hoan_thanh_api()
{
    // Sửa postJson thành putJson
    $response = $this->putJson('/api/chi-dinh/hoan-thanh/1', [
        'ghi_chu' => 'Kết quả xét nghiệm máu bình thường'
    ]);

    $response->assertStatus(200);
}
}