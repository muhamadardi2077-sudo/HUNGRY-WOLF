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
        Schema::table('absensi', function (Blueprint $table) {
            $table->foreign(['dicatat_oleh'], 'fk_absensi_guru')->references(['id'])->on('guru')->onUpdate('restrict')->onDelete('set null');
            $table->foreign(['siswa_id'], 'fk_absensi_siswa')->references(['id'])->on('siswa')->onUpdate('restrict')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('absensi', function (Blueprint $table) {
            $table->dropForeign('fk_absensi_guru');
            $table->dropForeign('fk_absensi_siswa');
        });
    }
};
