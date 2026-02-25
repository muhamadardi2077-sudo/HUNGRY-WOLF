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
        Schema::create('pelanggaran', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('siswa_id')->index('siswa_id');
            $table->date('tanggal')->index('tanggal');
            $table->time('waktu')->nullable();
            $table->enum('kategori', ['Ringan', 'Sedang', 'Berat']);
            $table->string('jenis_pelanggaran');
            $table->integer('poin');
            $table->text('sanksi')->nullable();
            $table->text('keterangan')->nullable();
            $table->unsignedBigInteger('dicatat_oleh')->nullable()->index('fk_pelanggaran_guru');
            $table->timestamp('created_at')->nullable()->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->nullable()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pelanggaran');
    }
};
