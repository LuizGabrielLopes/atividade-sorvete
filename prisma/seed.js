const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
console.log('');
console.log('');
  console.log('🌱 Iniciando seed...');

  await prisma.movimentacao.deleteMany();
  await prisma.usuario.deleteMany();
  await prisma.sorvete.deleteMany();

  console.log('🧹 Dados antigos removidos.');

  const usuarios = await prisma.usuario.createMany({
    data: [
      { nome: 'admin', senha: bcrypt.hashSync('123', 10) },
    ],
  });

  console.log('👤 Usuários criados.');

  const sorvetes = await prisma.sorvete.createMany({
    data: [
      { nome: 'Chocolate', estoque_minimo: 10 },
      { nome: 'Morango', estoque_minimo: 10 },
      { nome: 'Baunilha', estoque_minimo: 10 },
    ],
  });

  console.log('🍦 Sorvetes criados.');

}

main()
  .then(() => console.log('✅ Seed concluído com sucesso!'))
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });