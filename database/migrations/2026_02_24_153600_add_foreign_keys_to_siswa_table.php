<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('siswa', function (Blueprint $table) {
            $table->foreign(['kelas_id'], 'fk_siswa_kelas')->references(['id'])->on('kelas')->onUpdate('restrict')->onDelete('set null');
            $table->foreign(['wali_kelas_id'], 'fk_siswa_wali_kelas')->references(['id'])->on('guru')->onUpdate('restrict')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('siswa', function (Blueprint $table) {
            $table->dropForeign('fk_siswa_kelas');
            $table->dropForeign('fk_siswa_wali_kelas');
        });
    }
};
