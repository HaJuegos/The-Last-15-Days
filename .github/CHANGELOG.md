# Changelog

Todos los cambios importantes de este proyecto se documentarán en este archivo.

El formato se basa en [Cómo llevar un registro de cambios](https://keepachangelog.com/en/1.0.0/), y este proyecto sigue las normas de [Versión semántica](https://semver.org/spec/v2.0.0.html).

## [0.0.13-beta - #22 Cambio] - 2026-12-30

### Lista de Cambios

- Varios arreglos de bugs relacionados con el bug request #59. (https://github.com/HaJuegos/The-Last-15-Days/issues/59)
- Se hizo una refacturación masiva sobre los timers persistentes de los debuffs, el timer del delfín y el timer de la trampa de oso para que no haya más problemas relacionados con los timers perdidos.
- Se hizo una refacturación masiva sobre el soul link para revivir correctamente a los jugadores y mantener coherencias de datos.
- Se hizo refacturación masiva sobre la generación de los backrooms.
- Se añade el comando /forcegobackrooms.
- Se centraliza la lógica de los timers en el add-on global para mantener persistencia de timers por día.
- Se hizo una estructura sólida sobre cómo se maneja world data; en caso de perderse, hace copia de datos, restaura la entidad y vuelve a la normalidad.
- Los backrooms ya no se generan infinitamente para revisar si están bien y se limitan a 3 pasadas de generación máximas.
- Cualquier día anterior al día 9, y pasar nuevamente al día 9, ya no desactiva por defecto los debuffs.

## [0.0.13-beta - #21 Cambio] - 2026-12-30

### Lista de Cambios

- Se añade más información a la wiki respecto a los add-ons DLCS.

## [0.0.13-beta - #20 Cambio] - 2026-12-30

### Lista de Cambios

- Se añade el nuevo Discord en la página principal del repositorio.
- Se añade a Shedow en los créditos del add-on.
- Se actualiza la wiki con información más reciente y coherente al desarrollo del add-on actual.
- Se suben nuevas imágenes actualizadas.

## [0.0.13-beta - #19 Cambio] - 2026-12-27

### Lista de Cambios

- Arreglos de bugs respecto a la pelea de RoyerBot con entidades.
- Un nuevo logro cuando se obtienen todos los discos y están en el inventario a la vez.
- Se hizo una refactorización completa de la dimensión de los backrooms porque no funcionaban.
- Se hizo una refactorización completa a la generación de RoyerBot NPC y DataWorldEntity para que no vuelvan a spawnear nuevamente.

## [0.0.13-beta - #18 Cambio] - 2026-12-26

### Lista de Cambios

- Varios arreglos de bugs, nerfeos y balanceos de mobs.
- Arreglos a los kits del add-on de eventos.

## [0.0.13-beta - #18 Cambio] - 2026-12-25

### Lista de Cambios

- Se arregla un problema con la variante del add-on del fastitem legacy.
- Se completa el add-on de kits de eventos.

## [0.0.13-beta - #17 Cambio] - 2026-12-25

### Lista de Cambios

- Se crea una variante del add-on para eventos personalizados prefabricados.
- Se crea una variante del add-on para utilizar el fastitems legacy por aparte.
- Se bufea el enderman un poco respecto al rango de deteccion.
- Se arregla un bug respecto a la slime pearl.
- Se nerfea el zorro del end para que ataque a 2 segundos por hit.
- Se añade un nuevo rango personalizado para loading.

## [0.0.13-beta - #16 Cambio] - 2026-12-24

### Lista de Cambios

- Las llamas fueron nerfeadas y ahora lanzan con más tiempo su escupitajo.
- Había errores de scripts que fueron solucionados y simplificados.
- Había errores de parámetros de entidades solucionados y simplificados.
- Los caballos zombis se quemaban por el sol.
- Los esqueletos fueron nerfeados con sus proyectiles explosivos, haciendo que lo lanzaran más lento.
- Cambió la probabilidad de dropeo de la armadura sneaky respecto a la llama y el ravager.
- No había alertas cuando conseguías la armadura sneaky.
- Había inconsistencias con el efecto de fatiga minera sin la armadura sneaky.
- Ahora los Endermans no se enojarán en primera instancia contigo y tienen menos rango de detección.
- Ahora los MagmaCubes tienen menos rango de deteccion.
- Ahora los Brutes tienen un chance aleatorio de detectarte a través de bloques.
- Se arregló un bug con el logro del escudo que te lo daba igualmente sin tener el escudo en mano.
- Se nerfeó el tiempo de disparo de flechas del brute, haciéndolo más lento.
- Se nerfeó el tiempo de melee normal con hacha del brute, haciéndolo más lento.
- Se añaden dos nuevos logros: Ojo espía, y una terrible fortaleza.
- El modulo de Utils del BP hacia falta en el repositorio.

## [0.0.13-beta - #15 Cambio] - 2026-12-23

### Lista de Cambios

- El Armorer Piglin no se spawneaba en el mundo.
- El daño por temperatura se podía salvar con efectos de pociones.
- Se arregló un bug de inconsistencias con la hitbox de la dinamita.
- El magmacopter del día 5 ignoraba las leyes de la física.
- Un bucle constante de scripts daba mucho lag.
- Un bucle constante de propiedades perdidas daba muchos logs.
- Se nerfea la regeneración del wither boss.
- Se eliminan archivos no relacionados con el add-on.

## [0.0.13-beta - #14 Cambio] - 2026-12-23

### Lista de Cambios

- Se migra el día 12 a la nueva API.
- Ahora el RoyerBotDragon tiene una variante RTX.

## [0.0.13-beta - #13 Cambio] - 2026-12-23

### Lista de Cambios

- Se migra el día 11 a la nueva API.
- El nombre del NPC de RoyerBot no aparecía siempre.
- Ahora el PVP está activo por defecto, pero no funciona hasta el día 9 sin el efecto de furia.
- Ahora el escupitajo de llama hace 700 de daño y no 100, ya que era evitable el oneshot.
- Ajustes de loot tables.
- Se restauró la alerta de que cuando golpeas a un brute, indicaba que no podías darle a melee y también el efecto de furia.
- Ahora la enfermera brillante tiene su generador custom y su variante RTX.
- Se añade un nuevo comando.

## [0.0.13-beta - #12 Cambio] - 2026-12-22

### Lista de Cambios

- Se migra el día 10 a la nueva API.
- Algunos bugs solucionados debido a nuevos parámetros de Minecraft 26.70.
- Arreglos de bugs con inconsistencias perdidas del add-on original.
- La corona ya no da efectos infinitos inconsistentemente.
- Ya no es posible obtener una botella ominosa debido a que se reintegró el loop que limpia el ítem.
- Se integraron a varios mobs e ítems, sus versiones RTX. Ya todos los ítems finalmente tienen sus versiones RTX adaptadas.
- Ahora la armadura falsa de netherite y la armadura cautelosa funcionan en mobs bebés.

## [0.0.13-beta - #11 Cambio] - 2026-12-19

### Lista de Cambios

- El zombie leader de una raid de zombies ya tiene mas vida.
- Limpieza general de dependencias inecesarias.
- Los efectos de la corona vuelven a darlo por medio de loops y no por medio de deteccion de items.
- Se migra el Dia 9 a la nueva API.
- Nuevos items con variantes RTX.

## [0.0.13-beta - #10 Cambio] - 2026-12-14

### Lista de Cambios

- Se migra el día 8 a nueva API.
- Se arregla el ítem de la geometría del charco de ácido.
- Ahora el charco de ácido va mucho más rápido.
- Ahora hay una explosión visual nuclear cuando el creeper radioactivo explota.
- Ahora los nuevos mobs de creepers tienen versión RTX.
- Ahora el charco tiene versión RTX.
- Faltaba el regalo de RoyerBot NPC en el Día 7.

## [0.0.13-beta - #9 Cambio] - 2026-12-13

### Lista de Cambios

- Se actualiza el add-on a la versión de MC 26.70.
- Todos los ítems custom de TheLast ahora funcionan con la segunda mano. Sin embargo, el PiglinMace no, por falta de compatibilidad con las animaciones, por el momento.
- Se migra el día 7 a la nueva API.
- Se elimina definitivamente el fastitem final.
- El Frostbite tiene nuevos cambios oficiales.
- Ahora la IronPolly tiene un filtro de sonido personalizado.
- Se arregló un bug con las texturas.

## [0.0.13-beta - #8 Cambio] - 2026-12-8

### Lista de Cambios

- Ya no se puede cocinar ancient debris de ninguna manera hasta el Día 6.
- Al minar ancient debris, este se convertirá en netherrack hasta el Día 6.
- Ya no se puede generar Wither Boss hasta el Día 5.
- Varios arreglos de bugs respecto a la actualización de la API SMAPI.
- Se migra el Día 6 a la nueva lógica.
- Se elimina el archivo global de ancient debris cocinado.
- Ahora la nueva variante del Hoglin en el Día 6 tiene su versión RTX y su versión Bebe adaptadas.
- El colmillo de hoglin ahora tiene su versión RTX.
- Se añadieron proyectiles faltantes de reflejar en el Hoglin del Día 6.
- Ahora, cuando un hoglin refleja un proyectil en el Día 6, este hará un sonido.
- Ahora los silverfish y endermites se enojan en conjunto y hacen grupos en conjunto.
- Los Wardens generados naturalmente en una Deep Dark despawnean por distancia. También, solo puede haber 5 como máximo spawneados naturalmente.

## [0.0.13-beta - #7 Cambio] - 2026-12-3

### Lista de Cambios

- Se cambia el sistema de regalos de RoyerBotNPC.
- Se agrega la banana como drop especial de los ominous trials.
- Se eliminan los comentarios de una funcion.
- Ahora los mooshrooms hacen empuje igual que las vacas.
- Había un error de tipado respecto a estados de bloques.
- Se migra la lógica del Día 5 a la nueva API.
- Se pone RTX a las nuevas entidades e ítems del Día 5.
- Se elimina el dropeo de la banana del add-on global.
- Se cambia la geometría de los espíritus del King Wither por errores de animación.
- Se arreglan las partículas del Illusioner.
- Se eliminan archivos viejos del repo.
- Se añaden variantes de tamaño del indicador de RoyerBotNPC del locatorbar.
- Se añade una nueva marca de agua con el indicador del commit como última versión del add-on.
- Se elimina el botón del marketplace del menú de pausa, el cómo se juega y el de los logros.
- Se eliminan las redundancias e intentos de eliminación de la seed del mundo.
- Se restauran las animaciones del Piglin Mace.
- Ahora las entidades custom del Día 5 tienen un generador personalizado.

## [0.0.13-beta - #6 Cambio] - 2026-11-18

### Lista de Cambios

- Ajustes de colores a las entidades e ítems globales respecto al RTX.
- Migración de lógica del Día 4 a la API nueva.
- Se añade el Ilusionista en el Día 4.
- Se cambian los cambios de dificultad.

## [0.0.13-beta - #5 Cambio] - 2026-11-15

### Lista de Cambios

- Migración de lógica del Día 3 a la API nueva.

## [0.0.13-beta - #4 Cambio] - 2026-11-14

### Lista de Cambios

- Ajustes de colores a las entidades del Día 0 y globales respecto al RTX.
- Se simplifica la lógica de los diálogos de RoyerBot NPC a un simple comando de ScriptEvent.
- Ahora las abejas spawnean en todos lados independientemente del bioma en el Día 2 y ya despawnean correctamente.
- Ahora los Zorros con datos viejos anteriores del Día 2 los actualizan correctamente.
- Ahora los Zorros Bebe tienen la textura de ladrón correctamente.
- Ahora las texturas de los zorros ladrones están adaptadas al RTX.
- Migración de lógica de Día 2 a la API nueva.

## [0.0.13-beta - #3 Cambio] - 2026-11-12

### Lista de Cambios

- El daño de temperatura ahora es mas visual usando los tipos de daños en concreto. Si intentas evitar el daño de fuego, te aplicara igualmente el daño.
- Las cabras ahora hacen mucho empuje al atacar.
- Ahora los Aldeanos tienen variantes de colores. ¿Porque? Si.

## [0.0.13-beta - #3 Cambio] - 2026-11-09

### Lista de Cambios

- Se añaden variaciones de texturas del locatorbar de RoyerBot NPC, dependiendo de la distancia del jugador. Tiene hasta un máximo de 3 variantes.
- Se añade que obligatoriamente se activa el locator bar en el mundo por defecto.
- Se crea un bioma llamado "Backrooms" para la dimensión "Backrooms". Este mismo se cataloga como bioma frío.
- Se migra la dimensión de los "Backrooms" de scripts a un JSON definido. Su máximo de altura es de -16 a 32.
- Arreglos de bugs respecto a la API.
- Se permite el uso de vibrant visuals con el add-on.
- Se arregló un bug respecto a los gatos renombrados con el nombre "miembro de la comunidad" cuando son domados. Ya no aparecen enteramente de color rojo.

## [0.0.13-beta - #2 Cambio] - 2026-10-27

### Lista de Cambios

- Hacia falta la version nueva de MC en los texts files.
- Habia un error en el package.

## [0.0.13-beta - #1 Cambio] - 2026-10-27

### Lista de Cambios

- Se inicia una nueva rama llamada "v0.0.13-beta" donde tendrá la nueva lógica de los repositorios: [simplified-mojang-JSONs](https://github.com/HaJuegos/simplified-mojang-JSONs) y [br-ar](https://github.com/Torrekie/br-ar) para su próximo nuevo desarrollo.
- Limpieza general del repositorio del código viejo en la nueva rama.
- Ajustes de varios archivos necesarios del repositorio.
- Migración de lógica a Día0 y Eventos Globales. (Faltan muchos cambios más).
- Se inicia una nueva version del add-on, la misma de la rama.
