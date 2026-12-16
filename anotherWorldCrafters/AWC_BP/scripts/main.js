import { world } from "@minecraft/server";

// Another World Crafters — エントリーポイント
// 各システム（進化・クラフト・拠点など）はここから読み込む予定。

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  player.sendMessage("§b[Another World Crafters]§r 異世界へようこそ。生き延びて、進化しよう。");
});
