import hre from "hardhat";

async function main() {
  // Получаем фабрику контракта через hre.ethers
  const HelloWorld = await hre.ethers.getContractFactory("HelloWorld");

  // Деплоим контракт с начальными данными
  const hello = await HelloWorld.deploy("Привет, блокчейн!");

  // Ждём пока контракт будет задеплоен
  await hello.deployed();

  console.log("HelloWorld deployed to:", hello.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
