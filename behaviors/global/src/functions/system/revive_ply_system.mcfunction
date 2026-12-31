gamemode survival @s

tag @s add isLinked
tag @s remove kit
tag @s remove death
tag @s remove banned

effect @s slow_falling 10 100 true

playsound ambient.respawned_ply @a ~~~

particle ha:totem_link_particle ~~1~
particle ha:get_armor_particle ~~1~