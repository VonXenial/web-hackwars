# Base de Datos de Protocolos de HackWars

### DDoS
**[MECANISMO TÉCNICO]**
El ataque de Denegación de Servicio Distribuido (DDoS) opera inundando el ancho de banda o los recursos de un sistema objetivo mediante el uso de múltiples fuentes de tráfico coordinadas. A diferencia de un DoS convencional, utiliza una arquitectura distribuida (botnets) para amplificar el volumen de paquetes (ICMP, UDP o SYN), saturando las tablas de estado del servidor o los enlaces de red.

**[CONTEXTO E IMPACTO]**
Históricamente, los ataques DDoS han sido utilizados para parálisis geopolítica y extorsión. Casos como el ataque a Dyn en 2016 demostraron cómo dispositivos IoT mal asegurados pueden tumbar gran parte del internet global. En el juego, representa la saturación total de los recursos del host objetivo.

**[LÓGICA DE CONTENCIÓN]**
La defensa requiere soluciones de mitigación en la capa de red que utilicen limpieza de tráfico (scrubbing), balanceo de carga masivo y redes de entrega de contenido (CDN) para absorber y filtrar las peticiones maliciosas antes de que lleguen al origen.

### Redirección (DNS Cache)
**[MECANISMO TÉCNICO]**
El envenenamiento de caché DNS (DNS Cache Poisoning) consiste en introducir registros falsificados en la base de datos de un resolutor DNS. Esto provoca que el servidor devuelva direcciones IP incorrectas, desviando el tráfico legítimo hacia servidores controlados por el atacante sin que el usuario lo perciba.

**[CONTEXTO E IMPACTO]**
Es una técnica de redirección invisible sumamente efectiva para campañas de phishing masivo. El ataque Kaminsky en 2008 expuso debilidades críticas en el protocolo UDP que obligaron a una actualización global de los sistemas DNS.

**[LÓGICA DE CONTENCIÓN]**
Se mitiga mediante la implementación de DNSSEC (Extensiones de Seguridad del DNS), que añade firmas criptográficas a los registros, asegurando que la información recibida no ha sido alterada en tránsito.

### Firewall
**[MECANISMO TÉCNICO]**
Un cortafuegos es un sistema de seguridad de red que monitorea y controla el tráfico entrante y saliente basado en reglas de seguridad predefinidas. Establece una barrera entre una red interna de confianza y redes externas no confiables.

**[CONTEXTO E IMPACTO]**
Es la primera línea de defensa en cualquier infraestructura. Desde filtrado de paquetes simple hasta inspección profunda de estado (SPI), los firewalls han evolucionado para detener ataques en casi todas las capas del modelo OSI.

**[LÓGICA DE CONTENCIÓN]**
El endurecimiento de firewalls implica aplicar el principio de "denegación por defecto", permitiendo únicamente el tráfico estrictamente necesario para la operación del negocio.

### Ambos Lados (MITM)
**[MECANISMO TÉCNICO]**
En un ataque de Hombre en el Medio (Man-in-the-Middle), el atacante se sitúa físicamente o lógicamente entre dos partes que se comunican, interceptando y potencialmente alterando los datos en tiempo real sin que ninguna de las partes lo advierta.

**[CONTEXTO E IMPACTO]**
Es el método principal para extraer tokens de sesión y credenciales en redes Wi-Fi inseguras. Permite la degradación de comunicaciones cifradas mediante técnicas de "SSL Stripping".

**[LÓGICA DE CONTENCIÓN]**
El uso de cifrado de extremo a extremo, túneles VPN y la verificación estricta de certificados digitales son las únicas defensas eficaces contra esta forma de interceptación.

### Escaneo de Puertos (Nmap)
**[MECANISMO TÉCNICO]**
El escaneo de puertos identifica qué servicios están escuchando en un servidor remoto mediante el envío de paquetes de sondeo (SYN, ACK) y el análisis de las respuestas. Determina el estado de los puertos (Abierto, Cerrado, Filtrado).

**[CONTEXTO E IMPACTO]**
Nmap es la herramienta estándar de oro para el reconocimiento. Permite realizar "fingerprinting" del sistema operativo y detectar versiones de software vulnerables antes de proceder a la explotación.

**[LÓGICA DE CONTENCIÓN]**
La detección se logra mediante IDS/IPS que identifican patrones de escaneo secuencial o disperso, y la reducción de la superficie de ataque cerrando puertos innecesarios.

### Parche (Update)
**[MECANISMO TÉCNICO]**
Un parche es una actualización de software diseñada para corregir vulnerabilidades, errores (bugs) o mejorar el rendimiento de una aplicación o sistema operativo. En seguridad, el "patch management" es vital para cerrar brechas conocidas.

**[CONTEXTO E IMPACTO]**
Muchos de los ataques más devastadores, como WannaCry, explotaron vulnerabilidades para las cuales ya existía un parche, pero que las organizaciones no habían aplicado a tiempo.

**[LÓGICA DE CONTENCIÓN]**
Requiere una política de ingeniería de seguridad ágil, pruebas de regresión y el despliegue automatizado de actualizaciones críticas para minimizar la ventana de exposición.

### Ping
**[MECANISMO TÉCNICO]**
Utiliza el Protocolo de Mensajes de Control de Internet (ICMP) para verificar la accesibilidad de un host y medir la latencia de red. Envía una petición de eco y espera la respuesta correspondiente.

**[CONTEXTO E IMPACTO]**
Aunque es una herramienta de diagnóstico inocua, iteraciones maliciosas como el "Ping de la Muerte" se usaban para colapsar sistemas antiguos enviando paquetes ICMP sobredimensionados.

**[LÓGICA DE CONTENCIÓN]**
Muchos firewalls modernos bloquean o limitan las peticiones ICMP externas para ocultar la presencia de hosts y evitar ataques de reconocimiento o inundación.

### Reiniciar Sistema
**[MECANISMO TÉCNICO]**
Proceso de apagado y encendido que limpia la memoria volátil (RAM) y finaliza todos los procesos activos a nivel de sistema operativo. Especiamente efectivo para eliminar malware que no ha logrado persistencia en disco.

**[CONTEXTO E IMPACTO]**
En ciberseguridad, el reinicio es a menudo el paso final para cargar actualizaciones de kernel o para interrumpir asaltos de malware "fileless" (sin archivos) que residen puramente en la memoria.

**[LÓGICA DE CONTENCIÓN]**
Forma parte de la respuesta inicial ante incidentes para estabilizar un host comprometido, aunque debe realizarse con precaución para no destruir evidencia forense volátil.

### Cifrado (SSL/TLS)
**[MECANISMO TÉCNICO]**
Protocolos criptográficos que proporcionan seguridad en las comunicaciones sobre una red. Utilizan certificados X.509 y una jerarquía de confianza para cifrar el tráfico mediante algoritmos simétricos e intercambio de claves asimétrico.

**[CONTEXTO E IMPACTO]**
Es la base del comercio electrónico y la privacidad en la web (HTTPS). Sin SSL/TLS, cualquier dato transmitido sería legible por cualquier nodo intermedio (sniffing).

**[LÓGICA DE CONTENCIÓN]**
Se deben utilizar las versiones más recientes (TLS 1.3) y algoritmos con "Perfect Forward Secrecy" para garantizar que, si una clave se compromete, las sesiones pasadas sigan protegidas.

### Troyano (Backdoor)
**[MECANISMO TÉCNICO]**
Malware camuflado como software legítimo que, al ejecutarse, abre un puerto de comunicación o instala un canal de acceso remoto (backdoor) para que un atacante tome control del sistema de forma persistente.

**[CONTEXTO E IMPACTO]**
A diferencia de los virus, dependen de la ingeniería social. Casos como el troyano Emotet han causado daños millonarios al funcionar como distribuidores de otros tipos de malware (ransomware).

**[LÓGICA DE CONTENCIÓN]**
Requiere controles estrictos de ejecución de aplicaciones (whitelisting), análisis heurístico en endpoints y educación de usuarios sobre descarga de fuentes no verificadas.

### Firmas de Antivirus
**[MECANISMO TÉCNICO]**
Método de detección basado en la comparación del código de un archivo con una base de datos de huellas digitales (hashes) de malware conocido. Si el código coincide con una firma, se bloquea la ejecución.

**[CONTEXTO E IMPACTO]**
Es el método de defensa más tradicional. Aunque es efectivo contra malware conocido, es inútil frente a amenazas de día cero o malware polimórfico que cambia su código para evadir la firma.

**[LÓGICA DE CONTENCIÓN]**
Las defensas modernas complementan las firmas con telemetría en la nube y análisis de comportamiento para identificar patrones sospechosos incluso si la firma no existe.

### Despliegue de Honeypot
**[MECANISMO TÉCNICO]**
Un sistema o red trampa configurado intencionalmente para ser vulnerable. Su propósito es atraer a los atacantes para que estos revelen sus tácticas, herramientas y orígenes sin poner en riesgo la producción real.

**[CONTEXTO E IMPACTO]**
Los honeypots proporcionan inteligencia de amenazas (Threat Intelligence) de gran valor, permitiendo a los defensores anticiparse a nuevas tendencias de ataque y grupos de APT.

**[LÓGICA DE CONTENCIÓN]**
Deben estar estrictamente aislados de la red real para evitar que el atacante use el señuelo como puente o "pivot" hacia la infraestructura genuina.

### Aislamiento de Red
**[MECANISMO TÉCNICO]**
Estrategia que divide una red en segmentos aislados lógicamente (VLANs, Subnets). Si un segmento es comprometido, el atacante no puede moverse lateralmente hacia el resto de la organización.

**[CONTEXTO E IMPACTO]**
Es fundamental para proteger infraestructuras críticas. En el juego, el aislamiento bloquea la capacidad de propagación de infecciones como gusanos o ransomware entre casillas enemigas.

**[LÓGICA DE CONTENCIÓN]**
Se implementa mediante políticas de microsegmentación y cortafuegos internos que limitan el tráfico entre zonas de diferente nivel de confianza por defecto.

### Phishing
**[MECANISMO TÉCNICO]**
Ataque de ingeniería social que utiliza comunicaciones fraudulentas (correo, SMS) para engañar al usuario y que este revele información sensible o ejecute archivos maliciosos.

**[CONTEXTO E IMPACTO]**
ElPhishing es la principal causa de brechas de seguridad en el mundo, aprovechando el eslabón más débil: el factor humano. Las campañas pueden ser masivas o dirigidas (spear phishing).

**[LÓGICA DE CONTENCIÓN]**
Filtros de correo inteligentes, autenticación multifactor (MFA) y programas continuos de concientización para empleados.

### Ransomware
**[MECANISMO TÉCNICO]**
Malware que cifra los archivos del usuario mediante algoritmos de cifrado asimétrico fuertes (RSA/AES), exigiendo el pago de un rescate para entregar la clave de descifrado.

**[CONTEXTO E IMPACTO]**
Ha evolucionado hacia la "doble extorsión", donde además de cifrar, el atacante roba datos para amenazar con su publicación. Es la mayor amenaza financiera para empresas y hospitales hoy en día.

**[LÓGICA DE CONTENCIÓN]**
Respaldos (backups) inmutables y fuera de línea, aislamiento de red y una política estricta de no pago para desalentar el modelo de negocio criminal.

### Proxy Inverso
**[MECANISMO TÉCNICO]**
Servidor intermedio que se sitúa frente a los servidores web del backend. Recibe las peticiones externas, realiza inspección de seguridad, terminación SSL y las reenvía a la infraestructura interna de forma anónima.

**[CONTEXTO E IMPACTO]**
Protege la identidad y ubicación real de los servidores internos, proporcionando una capa adicional de protección contra DDoS y ataques dirigidos a la aplicación.

**[LÓGICA DE CONTENCIÓN]**
Configuración mediante WAF para filtrar peticiones sospechosas antes de que lleguen al "core" de la aplicación.

### Sandbox
**[MECANISMO TÉCNICO]**
Entorno virtualizado y estrictamente aislado donde se ejecuta código sospechoso para analizar su comportamiento sin riesgo para el sistema anfitrión. Captura llamadas al sistema y modificaciones de archivos.

**[CONTEXTO E IMPACTO]**
Es esencial en el análisis de malware corporativo. Las pasarelas de correo modernas "detonan" cada adjunto en un sandbox antes de entregarlo al buzón del usuario.

**[LÓGICA DE CONTENCIÓN]**
Utiliza hipervisores de seguridad para garantizar que el malware no pueda detectar el entorno virtual ni escapar del aislamiento (VM Escape).

### Sniffer de Paquetes
**[MECANISMO TÉCNICO]**
Herramienta que pone la interfaz de red en modo promiscuo para capturar toda la información de los paquetes que circulan por el segmento de red, permitiendo ver el tráfico en bruto (Wireshark, TCPDump).

**[CONTEXTO E IMPACTO]**
Útil para debugging de redes, pero devastador en manos de hackers para robar contraseñas transferidas sin cifrar (telnet, ftp, http básico).

**[LÓGICA DE CONTENCIÓN]**
Uso mandatorio de cifrado en todas las capas y conmutación de red inteligente (Switches) para limitar el dominio de difusión de los paquetes.

### Gusano de Propagación
**[MECANISMO TÉCNICO]**
Clase de malware autorreplicante que se propaga de forma autónoma a través de redes explotando vulnerabilidades en servicios (SMB, RDP). A diferencia de los virus, no requiere interacción humana para infectar nuevos hosts.

**[CONTEXTO E IMPACTO]**
Gusanos famosos como NotPetya o Conficker han causado daños globales en minutos, saturando redes con su tráfico de replicación y colapsando infraestructuras críticas.

**[LÓGICA DE CONTENCIÓN]**
Aplicación rápida de parches de seguridad, cierre de puertos administrativos redundantes y segmentación de red agresiva.

### Explotación de Zero-Day
**[MECANISMO TÉCNICO]**
Uso de una vulnerabilidad de software desconocida para el fabricante y para la cual no existe parche. El "Día Cero" se refiere al tiempo que el desarrollador ha tenido para solucionar el fallo: cero días.

**[CONTEXTO E IMPACTO]**
Son las armas más valiosas y peligrosas del ciberespacio, a menudo guardadas por agencias de inteligencia o vendidas por millones de dólares en el mercado negro.

**[LÓGICA DE CONTENCIÓN]**
Defensa basada en el comportamiento (heurística), sandboxing de aplicaciones y auditoría de código regular para descubrir fallos antes que los actores maliciosos.

### Escaneo Lidar (Activo)
**[MECANISMO TÉCNICO]**
Técnica de reconocimiento avanzado que realiza un barrido masivo sobre rangos de IP para detectar infraestructuras ocultas y servicios no documentados con precisión quirúrgica.

**[CONTEXTO E IMPACTO]**
Representa el reconocimiento de alta precisión necesario para ataques de estado-nación. En el juego, revela las capas ocultas y debilidades de la defensa enemiga.

**[LÓGICA DE CONTENCIÓN]**
Uso de sistemas de engaño (Deception), ocultamiento de banners de servicios y limitación de respuestas ICMP/SYN de fuentes no autorizadas.

### ARP Cache Poisoning
**[MECANISMO TÉCNICO]**
Inundación de la red local con respuestas ARP falsificadas para vincular la dirección MAC del atacante con la IP de la puerta de enlace (Gateway). Esto redirige todo el tráfico de la red local a través del hacker.

**[CONTEXTO E IMPACTO]**
Es el precursor técnico de los ataques MITM en redes locales de oficina o redes públicas. Permite interceptar todo el tráfico de una LAN sin que los dispositivos sospechen.

**[LÓGICA DE CONTENCIÓN]**
Implementación de DAI (Dynamic ARP Inspection) en los switches de red y configuración de tablas ARP estáticas en servidores de alta sensibilidad.

### Fuerza Bruta (Hashcat)
**[MECANISMO TÉCNICO]**
Intento sistemático de adivinar una credencial verificando cada combinación posible. Hashcat utiliza la potencia masiva de cálculo de las GPUs para romper hashes de contraseñas mediante diccionarios y reglas.

**[CONTEXTO E IMPACTO]**
Afecta a cualquier sistema de autenticación débil. La evolución de la computación ha hecho que contraseñas que antes tardaban años en romperse ahora caigan en segundos.

**[LÓGICA DE CONTENCIÓN]**
Uso de hashes con "Salt" (sal) aleatoria, algoritmos de derivación de claves lentos y políticas de bloqueo de cuenta tras múltiples reintentos fallidos.

### Ataque de Diccionario
**[MECANISMO TÉCNICO]**
Subconjunto de la fuerza bruta que, en lugar de probar combinaciones aleatorias, utiliza listas de palabras predefinidas, contraseñas comprometidas previas y patrones comunes de usuarios.

**[CONTEXTO E IMPACTO]**
Es extremadamente eficiente contra humanos, quienes suelen elegir palabras del diccionario o variaciones predecibles (ej. P@ssw0rd123).

**[LÓGICA DE CONTENCIÓN]**
Listas negras de contraseñas prohibidas en el sistema y fomento del uso de frases de contraseña (passphrases) largas que no figuren en diccionarios estándar.

### Actualización Forzada
**[MECANISMO TÉCNICO]**
Política administrativa que obliga a los endpoints a descargar e instalar parches de seguridad de forma inmediata, ignorando la intervención del usuario para garantizar la integridad de la red.

**[CONTEXTO E IMPACTO]**
Es la respuesta operacional para cerrar la brecha entre el descubrimiento de un exploit y la infección masiva. Previene la propagación de gusanos en entornos corporativos.

**[LÓGICA DE CONTENCIÓN]**
Asegurar que los servidores de actualización son legítimos mediante firmas de código digitales y evitar interrupciones críticas en sistemas de alta disponibilidad.

### Servidor Web (HTTP)
**[MECANISMO TÉCNICO]**
Infraestructura que aloja aplicaciones accesibles vía navegador. Utiliza el protocolo HTTP/HTTPS y es la interfaz principal para la mayoría de los servicios digitales modernos.

**[CONTEXTO E IMPACTO]**
Por su exposición pública, es el objetivo principal para inyecciones, ataques a la lógica de negocio y robo de datos masivo.

**[LÓGICA DE CONTENCIÓN]**
Endurecimiento del sistema operativo (OS hardening), configuración segura del servidor (Apache/Nginx) y uso mandatorio de cabeceras de seguridad.

### Monitorización IDS
**[MECANISMO TÉCNICO]**
Sistema de Detección de Intrusos que analiza el tráfico de red en busca de firmas de ataques conocidos o anomalías sospechosas, generando alertas para los analistas de seguridad.

**[CONTEXTO E IMPACTO]**
Funciona como las cámaras de seguridad de una red. Proporciona visibilidad sobre asaltos en curso y es vital para la investigación forense tras un incidente.

**[LÓGICA DE CONTENCIÓN]**
Actualización constante de las bases de datos de firmas y ajuste fino de los umbrales de detección para minimizar falsos positivos.

### IP Spoofing
**[MECANISMO TÉCNICO]**
Engaño de red donde el atacante envía paquetes con una dirección IP de origen falsificada. El receptor asume que el paquete proviene de una fuente legítima o confiable.

**[CONTEXTO E IMPACTO]**
Es la técnica base para ataques DDoS de reflexión/amplificación y para eludir firewalls básicos que confían únicamente en el origen de las direcciones IP.

**[LÓGICA DE CONTENCIÓN]**
Filtrado de entrada y salida (Anti-spoofing) que bloquea paquetes cuyo origen no coincide con el segmento de red desde el que se reciben.

### SSH (Shell Seguro)
**[MECANISMO TÉCNICO]**
Protocolo de administración remota cifrado que permite operar servidores de forma segura. Utiliza criptografía de clave pública para autenticación y cifra todo el canal de comando.

**[CONTEXTO E IMPACTO]**
Reemplazó a protocolos vulnerables como Telnet. Es la herramienta principal de los administradores y, si se compromete, otorga control total sobre la infraestructura del host.

**[LÓGICA DE CONTENCIÓN]**
Desactivar el login de "root", usar autenticación mediante llaves privadas en lugar de contraseñas y cambiar el puerto por defecto para evitar escaneos automáticos.

### VPN (Túnel Cifrado)
**[MECANISMO TÉCNICO]**
Red Privada Virtual que crea un túnel cifrado sobre una red pública (Internet). Protege la privacidad de los datos en tránsito y permite el acceso seguro a recursos internos de la empresa.

**[CONTEXTO E IMPACTO]**
Esencial para el teletrabajo. Evita que terceros (como proveedores de internet o hackers en redes Wi-Fi) puedan espiar la actividad del usuario.

**[LÓGICA DE CONTENCIÓN]**
Uso de protocolos modernos (OpenVPN, WireGuard) y autenticación multifactor para evitar que el robo de una sola credencial comprometa todo el túnel.

### Cámara de Compensación (C&C)
**[MECANISMO TÉCNICO]**
Infraestructura central utilizada por los "pastores" de botnets para enviar órdenes a miles de computadoras infectadas. Los bots "llaman a casa" periódicamente para recibir nuevas instrucciones.

**[CONTEXTO E IMPACTO]**
Es el sistema nervioso de cualquier operación de malware a gran escala. Si se derriba el servidor C&C, la red de bots queda "descabezada" y deja de ser efectiva.

**[LÓGICA DE CONTENCIÓN]**
Bloqueo de dominios sospechosos mediante filtrado DNS y análisis de tráfico saliente para detectar patrones de "beaconing" del malware.

### Análisis Forense
**[MECANISMO TÉCNICO]**
Ciencia de recuperar e investigar material encontrado en dispositivos digitales tras un incidente de seguridad para reconstruir los hechos, identificar al autor y preservar evidencia legal.

**[CONTEXTO E IMPACTO]**
Vital para entender "cómo sucedió" y "qué se robó". Los informes forenses son la base para juicios legales y para mejorar las defensas tras un ataque exitoso.

**[LÓGICA DE CONTENCIÓN]**
Uso de copias de seguridad de logs centralizadas (SIEM) para asegurar que el atacante no pueda borrar las huellas de su actividad en el host infectado.

### Keylogger
**[MECANISMO TÉCNICO]**
Software o hardware diseñado para registrar de forma oculta cada pulsación del teclado realizada por el usuario, capturando nombres de usuario, contraseñas y mensajes privados.

**[CONTEXTO E IMPACTO]**
Es una herramienta clásica de espionaje y robo de credenciales bancarias. Se instala silenciosamente como parte de un troyano.

**[LÓGICA DE CONTENCIÓN]**
Uso de teclados virtuales, gestores de contraseñas y sistemas de detección de "hooks" a nivel de sistema operativo que intentan interceptar eventos de entrada.

### Política de No Pago
**[MECANISMO TÉCNICO]**
Directriz corporativa que prohíbe taxativamente el pago de rescates a cibercriminales, enfocando todos los recursos en la recuperación de datos mediante respaldos y resiliencia operacional.

**[CONTEXTO E IMPACTO]**
Pagar fomenta el crimen y no garantiza la devolución de los archivos. Organismos como el FBI y la Interpol recomiendan encarecidamente esta postura para destruir el modelo de negocio del ransomware.

**[LÓGICA DE CONTENCIÓN]**
Requiere una arquitectura de backups impecable e inmutable que permita a la empresa volver a operar sin depender de la clave del atacante.

### Payload (Metasploit)
**[MECANISMO TÉCNICO]**
La "carga útil" es el código específico que se ejecuta una vez que un exploit ha abierto una brecha en la defensa. Puede ser una shell remota, un virus, o un script de exfiltración de datos.

**[CONTEXTO E IMPACTO]**
Frameworks como Metasploit permiten a los auditores de seguridad elegir entre cientos de payloads para demostrar vulnerabilidades críticas en sistemas empresariales.

**[LÓGICA DE CONTENCIÓN]**
Prevención de ejecución de código en memoria, DEP (Prevención de Ejecución de Datos) y ASLR (Aleatorización del Diseño del Espacio de Direcciones).

### Ingeniería Inversa
**[MECANISMO TÉCNICO]**
Proceso de desensamblar o deconstruir software para entender su lógica interna, algoritmos y debilidades. Se utiliza para analizar muestras de malware y descubrir cómo funcionan realmente.

**[CONTEXTO E IMPACTO]**
Fundamental en la lucha contra el malware. Permite a los analistas de seguridad encontrar "kill switches" en códigos maliciosos y desarrollar vacunas eficientes.

**[LÓGICA DE CONTENCIÓN]**
Uso de técnicas de ofuscación de código y empaquetamiento (packing) para hacer más difícil y costosa la tarea del analista o el hacker.

### Rootkit
**[MECANISMO TÉCNICO]**
Software malicioso diseñado para ocultar su presencia y la de otros procesos en el sistema operando a niveles muy profundos (Kernel o Firmware). Inutiliza las herramientas de diagnóstico estándar que intentan detectarlo.

**[CONTEXTO E IMPACTO]**
Es el "santo grial" del malware persistente. Un sistema con un rootkit no es confiable, ya que el atacante controla lo que el propio sistema reporta al usuario o al antivirus.

**[LÓGICA DE CONTENCIÓN]**
Uso de arranque seguro (Secure Boot), verificación de integridad del kernel y escaneos forenses realizados desde un medio externo confiable.

### Spear Phishing
**[MECANISMO TÉCNICO]**
Variante del phishing altamente dirigida y personalizada. El atacante investiga a su víctima mediante OSINT para crear mensajes increíblemente convincentes que parecen provenir de fuentes internas o amigos íntimos.

**[CONTEXTO E IMPACTO]**
Es la táctica favorita de los grupos de APT para infiltrarse en redes gubernamentales o corporaciones de alto valor. Solo se necesita que una persona clave caiga para comprometer toda la red.

**[LÓGICA DE CONTENCIÓN]**
Sistemas de protección de correo con análisis de reputación y formación específica para personal jerárquico y administrativo de alto riesgo.

### Tor (Ruta Anónima)
**[MECANISMO TÉCNICO]**
The Onion Router cifrado y distribuye el tráfico a través de una red global de nodos voluntarios, ocultando la dirección IP y la ubicación del usuario original ante cualquier observador.

**[CONTEXTO E IMPACTO]**
Usado legítimamente para privacidad y por disidentes, pero también intensamente por hackers para ocultar el origen de sus ataques o para acceder a foros criminales en la "Dark Web".

**[LÓGICA DE CONTENCIÓN]**
Identificación de nodos de salida de Tor conocidos en los firewalls para bloquear accesos anónimos a servicios críticos si la política de la empresa lo requiere.

### Cross-Site Scripting (XSS)
**[MECANISMO TÉCNICO]**
Inyección de scripts maliciosos en páginas web visitadas por otros usuarios. El script se ejecuta en el navegador de la víctima, permitiendo robar cookies de sesión o redirigir al usuario.

**[CONTEXTO E IMPACTO]**
Afecta a millones de sitios web que no sanean correctamente la entrada de datos de los usuarios. Permite secuestrar cuentas incluso si el usuario no descarga nada.

**[LÓGICA DE CONTENCIÓN]**
Saneamiento estricto de entradas, uso de políticas de seguridad de contenido (CSP) y codificación de salida para asegurar que el navegador trate los datos como texto y no como código ejecutable.

### Criptografía Asimétrica
**[MECANISMO TÉCNICO]**
Uso de un par de claves: una pública para cifrar y una privada para descifrar. Esta base matemática permite la distribución segura de secretos y la creación de firmas digitales infalsificables.

**[CONTEXTO E IMPACTO]**
Es la tecnología que hace posible el internet seguro tal como lo conocemos. Permite que dos personas que nunca se han visto puedan comunicarse de forma privada sin intercambiar llaves previamente.

**[LÓGICA DE CONTENCIÓN]**
Mantener las claves privadas bajo resguardo absoluto, preferiblemente en hardware dedicado (HSM o Tokens de seguridad).

### Backup (Copia de Seguridad)
**[MECANISMO TÉCNICO]**
Proceso de duplicación de datos en sistemas secundarios externos y desconectados. Es la herramienta de recuperación definitiva ante pérdida de datos o desastres informáticos.

**[CONTEXTO E IMPACTO]**
Sin backups probados, una empresa puede quedar fuera del negocio permanentemente tras un ataque de ransomware. En el juego, permite restaurar la salud de los núcleos comprometidos.

**[LÓGICA DE CONTENCIÓN]**
Regla 3-2-1: Al menos 3 copias, en 2 formatos diferentes, con 1 de ellas fuera de línea (offline) y desconectada de la red principal.

### Botnet (Ejecución Masiva)
**[MECANISMO TÉCNICO]**
Red de dispositivos infectados ("zombis") controlados remotamente para realizar acciones coordinadas. Permite multiplicar la potencia de ataque de un solo individuo por miles o millones.

**[CONTEXTO E IMPACTO]**
En el juego, representa la capacidad de ejecutar múltiples procesos tácticos simultáneamente. En el mundo real, son la base de los ataques de fuerza bruta masivos y el envío de spam global.

**[LÓGICA DE CONTENCIÓN]**
Identificación de tráfico lateral inusual y monitorización de puertos de control de botnets conocidos.

### Compliance (Auditoría)
**[MECANISMO TÉCNICO]**
Certificación de que la infraestructura y procesos de una empresa cumplen con normativas legales (GDPR) o estándares técnicos (ISO 27001, SOC2). Implica revisión de logs, permisos y posturas de seguridad.

**[CONTEXTO E IMPACTO]**
Es vital para la confianza de los clientes y para evitar multas gubernamentales masivas. En el juego, representa la validación legal y técnica de tus sistemas de defensa.

**[LÓGICA DE CONTENCIÓN]**
Mantenimiento de registros detallados y automatización de la recolección de evidencia para auditorías recurrentes.

### Fuzzing
**[MECANISMO TÉCNICO]**
Pruebas de software automatizadas que inyectan datos inválidos, inesperados o aleatorios en las entradas de una aplicación para provocar un cuelgue o comportamiento anómalo.

**[CONTEXTO E IMPACTO]**
Es la forma técnica de descubrir nuevas vulnerabilidades de día cero antes de que los hackers lo hagan. Ayuda a asegurar los sistemas contra colapsos imprevistos.

**[LÓGICA DE CONTENCIÓN]**
Uso de validadores de entrada estrictos y manejo de excepciones robusto para evitar que datos malformados lleguen a capas críticas del software.

### Hardening de Sistema
**[MECANISMO TÉCNICO]**
Proceso sistemático de asegurar un host reduciendo su superficie de ataque. Incluye deshabilitar servicios innecesarios, cerrar puertos, aplicar principios de mínimo privilegio y configurar logs.

**[CONTEXTO E IMPACTO]**
Un servidor "endurecido" es extremadamente difícil de comprometer incluso si los atacantes logran entrar a la red. Es la base de la seguridad operativa.

**[LÓGICA DE CONTENCIÓN]**
Uso de plantillas de configuración segura (Benchmarks del CIS) y monitoreo constante de cambios no autorizados en la configuración del sistema.

### Autenticación Multifactor (MFA)
**[MECANISMO TÉCNICO]**
Sistema que requiere dos o más pruebas de identidad independientes: algo que sabes (contraseña), algo que tienes (teléfono) o algo que eres (huella dactilar).

**[CONTEXTO E IMPACTO]**
Es la defensa individual más potente. Detiene el 99% de los ataques basados en el robo de contraseñas, ya que el atacante carece del segundo factor físico del usuario.

**[LÓGICA DE CONTENCIÓN]**
Fomento del uso de llaves físicas (FIDO2) sobre mensajes SMS, los cuales pueden ser interceptados mediante "SIM Swapping".

### Sistema SCADA (Control Crítico)
**[MECANISMO TÉCNICO]**
Infraestructura que controla procesos industriales reales (electricidad, agua, fábricas). Conecta software lógico con hardware físico pesado mediante protocolos especializados.

**[CONTEXTO E IMPACTO]**
Son los objetivos más críticos para la ciber-guerra. Un ataque exitoso a un SCADA puede causar daños físicos en el mundo real, como apagones masivos o explosiones industriales.

**[LÓGICA DE CONTENCIÓN]**
Aislamiento físico completo (Air-gapping), criptografía en protocolos industriales y monitorización de integridad del firmware de los PLCs.

### SQL Injection (SQLi)
**[MECANISMO TÉCNICO]**
Vulnerabilidad que permite a un atacante interferir en las consultas que una aplicación web hace a su base de datos. Se inyectan comandos SQL en los campos de entrada para robar o destruir datos.

**[CONTEXTO E IMPACTO]**
Una de las vulnerabilidades más antiguas y destructivas. Ha permitido fugas de miles de millones de registros personales de grandes corporaciones.

**[LÓGICA DE CONTENCIÓN]**
Evitar el uso de consultas SQL directas. Uso obligatorio de "Sentencias Preparadas" o "Consultas Parametrizadas" que tratan la entrada del usuario como simples datos, nunca como código ejecutables.

### WAF (Web Application Firewall)
**[MECANISMO TÉCNICO]**
Cortafuegos especializado que opera en la Capa 7 (Aplicación), inspeccionando el tráfico HTTP detalladamente. Puede identificar inyecciones SQL, XSS y ataques a la lógica web que los firewalls normales no ven.

**[CONTEXTO E IMPACTO]**
Es la protección definitiva para servidores web. Crea una capa de filtrado inteligente que bloquea el tráfico malicioso antes de que este toque la aplicación web.

**[LÓGICA DE CONTENCIÓN]**
Ajuste fino de reglas para evitar bloqueos a usuarios legítimos y actualización automática basada en las últimas amenazas de vulnerabilidades web (OWASP Top 10).
