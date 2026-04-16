// =============================================
// HACKWARS – PROTOCOL CARDS | main.js (v1.0.2)
// =============================================

import './style.css';

// ---- Wiki lore from wiki_database.md ----
const WIKI = {
  'DDoS': {
    mecanismo: 'Inunda el ancho de banda de un objetivo usando miles de fuentes coordinadas (botnet). Satura las tablas de estado del servidor con paquetes ICMP, UDP o SYN.',
    impacto: 'El ataque a Dyn en 2016 tumbó gran parte del internet global usando IoT mal asegurado. Representa la parálisis total del host objetivo.',
    contencion: 'Mitigación con scrubbing de tráfico, balanceo de carga masivo y CDN para absorber las peticiones maliciosas antes del origen.',
  },
  'Firewall': {
    mecanismo: 'Monitorea y controla el tráfico entrante y saliente con reglas predefinidas. Establece una barrera entre redes de confianza y redes externas.',
    impacto: 'Primera línea de defensa. Desde filtrado de paquetes hasta inspección profunda de estado (SPI), detiene ataques en casi todas las capas OSI.',
    contencion: 'Principio de "denegación por defecto": permitir únicamente el tráfico estrictamente necesario para la operación.',
  },
  'Nmap': {
    mecanismo: 'Envía paquetes SYN/ACK para identificar servicios activos en un servidor remoto. Determina el estado de puertos: Abierto, Cerrado o Filtrado.',
    impacto: 'Herramienta estándar de reconocimiento. Permite fingerprinting del OS y detectar versiones de software vulnerables antes de explotar.',
    contencion: 'IDS/IPS que detectan patrones de escaneo secuencial y reducción de superficie de ataque cerrando puertos innecesarios.',
  },
  'Troyano': {
    mecanismo: 'Malware camuflado como software legítimo que abre un backdoor de acceso remoto persistente al ejecutarse.',
    impacto: 'Emotet causó daños millonarios funcionando como distribuidor de ransomware. Depende de ingeniería social para la infección inicial.',
    contencion: 'Whitelisting de aplicaciones, análisis heurístico en endpoints y educación sobre descarga desde fuentes no verificadas.',
  },
  'SSL/TLS': {
    mecanismo: 'Cifra las comunicaciones usando certificados X.509 y algoritmos de intercambio de claves asimétrico + cifrado simétrico de sesión.',
    impacto: 'Base del comercio electrónico (HTTPS). Sin él, todo nodo intermedio puede leer los datos en tránsito (sniffing).',
    contencion: 'Usar TLS 1.3 con Perfect Forward Secrecy para proteger sesiones pasadas aunque una clave futura sea comprometida.',
  },
  'Parche': {
    mecanismo: 'Actualización de software que corrige vulnerabilidades y bugs. El patch management cierra brechas conocidas antes de que sean explotadas.',
    impacto: 'WannaCry explotó sistemas donde el parche MS17-010 llevaba semanas disponible pero sin aplicar. La ventana de exposición es crítica.',
    contencion: 'Política ágil de ingeniería de seguridad, pruebas de regresión y despliegue automatizado de actualizaciones críticas.',
  },
  'DNS Cache': {
    mecanismo: 'Introduce registros DNS falsificados en un resolutor para desviar tráfico legítimo hacia servidores del atacante sin que el usuario lo perciba.',
    impacto: 'El ataque Kaminsky 2008 expuso vulnerabilidades críticas en UDP/DNS que obligaron a una actualización global del protocolo.',
    contencion: 'DNSSEC añade firmas criptográficas a los registros garantizando que la información no fue alterada en tránsito.',
  },
  'MITM': {
    mecanismo: 'El atacante se interpone entre dos partes comunicándose, interceptando y alterando datos en tiempo real sin que ninguna lo detecte.',
    impacto: 'Principal método para extraer tokens de sesión en Wi-Fi inseguro. Permite degradar cifrado mediante SSL Stripping.',
    contencion: 'Cifrado end-to-end, túneles VPN y verificación estricta de certificados digitales son las únicas defensas eficaces.',
  },
  'Ping': {
    mecanismo: 'Usa ICMP para verificar la accesibilidad de un host y medir latencia. Envía petición de eco y espera respuesta.',
    impacto: 'El "Ping de la Muerte" colapsaba sistemas antiguos con paquetes ICMP sobredimensionados. Herramienta de reconocimiento básico.',
    contencion: 'Firewalls modernos bloquean/limitan ICMP externos para ocultar la presencia de hosts y evitar inundación.',
  },
  'Reiniciar Sistema': {
    mecanismo: 'Limpia la RAM y finaliza todos los procesos activos. Efectivo para eliminar malware fileless que reside puramente en memoria.',
    impacto: 'Paso final para cargar actualizaciones de kernel o interrumpir malware sin archivos. Destruye evidencia forense volátil.',
    contencion: 'Primer paso en respuesta a incidentes para estabilizar un host, con precaución de preservar evidencia antes de reiniciar.',
  },
  'Gusano': {
    mecanismo: 'Malware autorreplicante que se propaga explotando vulnerabilidades en servicios (SMB, RDP) sin interacción humana.',
    impacto: 'NotPetya y Conficker causaron daños globales en minutos saturando redes con tráfico de replicación.',
    contencion: 'Parches rápidos, cierre de puertos administrativos redundantes y segmentación de red agresiva.',
  },
  'Aislamiento Red': {
    mecanismo: 'Divide la red en segmentos lógicos aislados (VLANs, Subnets). Si un segmento se compromete, el atacante no puede moverse lateralmente.',
    impacto: 'Fundamental para infraestructuras críticas. Bloquea la propagación de gusanos y ransomware entre zonas de la red.',
    contencion: 'Microsegmentación y cortafuegos internos que limitan el tráfico entre zonas de diferente nivel de confianza por defecto.',
  },
  'Ransomware': {
    mecanismo: 'Cifra archivos con RSA/AES exigiendo pago por la clave de descifrado. La "doble extorsión" también roba datos para publicarlos.',
    impacto: 'Mayor amenaza financiera actual para empresas y hospitales. Ha evolucionado a ransomware-as-a-service en el mercado negro.',
    contencion: 'Backups inmutables offline, aislamiento de red y política de no pago para desalentar el modelo de negocio criminal.',
  },
  'Phishing': {
    mecanismo: 'Ingeniería social via correo/SMS fraudulentos para engañar al usuario a revelar credenciales o ejecutar archivos maliciosos.',
    impacto: 'Principal causa de brechas de seguridad globalmente. El eslabón más débil es siempre el factor humano.',
    contencion: 'Filtros de correo con IA, MFA obligatorio y programas continuos de concientización para empleados.',
  },
  'Sandbox': {
    mecanismo: 'Entorno virtualizado aislado donde se ejecuta código sospechoso para analizar su comportamiento sin riesgo para el sistema real.',
    impacto: 'Las pasarelas de correo detonan cada adjunto en un sandbox antes de entregarlo. Esencial en análisis de malware corporativo.',
    contencion: 'Hipervisores de seguridad que evitan la detección del entorno virtual (anti-VM evasion) y el escape del aislamiento.',
  },
  'Zero-Day': {
    mecanismo: 'Explota una vulnerabilidad desconocida para el fabricante, sin parche disponible. El "Día Cero" es el tiempo que el desarrollador tuvo para corregirlo.',
    impacto: 'Las armas más valiosas del ciberespacio. Se venden por millones en el mercado negro y son reservadas por agencias de inteligencia.',
    contencion: 'Defensa basada en comportamiento (heurística), sandboxing de aplicaciones y auditorías de código regulares.',
  },
  'Proxy Inverso': {
    mecanismo: 'Servidor intermedio frente a los backends. Recibe peticiones externas, hace inspección de seguridad y terminación SSL, luego reenvía.',
    impacto: 'Protege la identidad y ubicación real de los servidores internos contra DDoS y ataques dirigidos a la aplicación.',
    contencion: 'Configuración WAF para filtrar peticiones sospechosas antes de que lleguen al core de la aplicación.',
  },
  'Sniffer': {
    mecanismo: 'Pone la interfaz de red en modo promiscuo para capturar todos los paquetes del segmento (Wireshark, TCPDump).',
    impacto: 'Roba contraseñas de protocolos sin cifrar (telnet, FTP, HTTP básico). Devastador en redes mal segmentadas.',
    contencion: 'Cifrado mandatorio en todas las capas y switches inteligentes para limitar el dominio de difusión.',
  },
  'Honeypot': {
    mecanismo: 'Sistema trozo configurado intencionalmente vulnerable para atraer atacantes y estudiar sus tácticas sin riesgo para producción.',
    impacto: 'Genera Threat Intelligence de alto valor para anticipar nuevas tendencias de APT y grupos organizados.',
    contencion: 'Aislamiento estricto de la red real para evitar que el atacante use el señuelo como pivot hacia la infraestructura legítima.',
  },
  'Antivirus': {
    mecanismo: 'Compara el código de archivos con una base de datos de hashes de malware conocido. Coincidencia = bloqueo de ejecución.',
    impacto: 'Efectivo contra malware conocido, inútil frente a zero-days o malware polimórfico que cambia su código para evadir firmas.',
    contencion: 'Complementar firmas con telemetría en la nube y análisis de comportamiento para detectar amenazas sin firma conocida.',
  },
  'Hashcat': {
    mecanismo: 'Usa la potencia de GPUs para romper hashes de contraseñas mediante diccionarios y reglas de transformación sistemáticas.',
    impacto: 'Contraseñas que antes tardaban años en romperse ahora caen en segundos con hardware moderno de computación paralela.',
    contencion: 'Hashes con salt aleatorio, algoritmos lentos (bcrypt, Argon2) y bloqueo de cuenta tras múltiples reintentos fallidos.',
  },
  'Actualización': {
    mecanismo: 'Política que obliga a descargar e instalar parches de seguridad de forma inmediata, ignorando la intervención del usuario.',
    impacto: 'Cierra la brecha entre descubrimiento de exploit e infección masiva. Previene propagación de gusanos en entornos corporativos.',
    contencion: 'Verificar firma digital de los servidores de actualización y evitar interrupciones en sistemas de alta disponibilidad.',
  },
  'Dict Attack': {
    mecanismo: 'Fuerza bruta optimizada usando listas de palabras predefinidas, contraseñas previas filtradas y patrones comunes de usuarios.',
    impacto: 'Extremadamente eficiente contra humanos que usan palabras del diccionario o variaciones predecibles (P@ssw0rd123).',
    contencion: 'Listas negras de contraseñas prohibidas y fomento de passphrases largas que no figuren en diccionarios estándar.',
  },
  'Servidor HTTP': {
    mecanismo: 'Infraestructura que sirve aplicaciones web vía HTTP/HTTPS. Interfaz principal para la mayoría de servicios digitales.',
    impacto: 'Por su exposición pública, es el objetivo principal para inyecciones, ataques a la lógica y robo de datos masivo.',
    contencion: 'OS hardening, configuración segura del servidor (Apache/Nginx) y cabeceras de seguridad HTTP mandatorias.',
  },
  'IP Spoofing': {
    mecanismo: 'Envía paquetes IP con dirección de origen falsificada. El receptor asume que provienen de una fuente legítima o confiable.',
    impacto: 'Base para DDoS de reflexión/amplificación y para eludir firewalls que confían únicamente en el origen de la IP.',
    contencion: 'Filtrado anti-spoofing en routers que bloquea paquetes cuya IP de origen no coincide con el segmento de red esperado.',
  },
  'IDS': {
    mecanismo: 'Analiza el tráfico de red en busca de firmas de ataques conocidos o anomalías sospechosas y genera alertas para analistas.',
    impacto: 'Funciona como cámara de seguridad de la red. Vital para detección de asaltos en curso e investigación forense.',
    contencion: 'Actualización constante de firmas y ajuste de umbrales de detección para minimizar falsos positivos.',
  },
  'Lidar Activo': {
    mecanismo: 'Barrido masivo sobre rangos de IP para detectar infraestructuras ocultas y servicios no documentados con precisión quirúrgica.',
    impacto: 'Reconocimiento de alta precisión usado en ataques de estado-nación. Revela las capas ocultas de la defensa enemiga.',
    contencion: 'Sistemas de engaño (Deception), ocultamiento de banners de servicios y limitación de respuestas a fuentes no autorizadas.',
  },
  'SSH': {
    mecanismo: 'Protocolo de administración remota cifrado con criptografía de clave pública. Cifra todo el canal de comando del servidor.',
    impacto: 'Reemplazó a Telnet. Si se compromete, otorga control total sobre la infraestructura del host objetivo.',
    contencion: 'Desactivar login de root, usar llaves privadas en lugar de contraseñas y cambiar el puerto 22 por defecto.',
  },
  'VPN': {
    mecanismo: 'Crea un túnel cifrado sobre Internet. Protege datos en tránsito y permite acceso seguro a recursos internos de la empresa.',
    impacto: 'Esencial para teletrabajo. Evita que ISPs o hackers en Wi-Fi público espíen la actividad del usuario.',
    contencion: 'Protocolos modernos (OpenVPN, WireGuard) con MFA para evitar que el robo de una credencial comprometa todo el túnel.',
  },
  'C&C': {
    mecanismo: 'Infraestructura central para enviar órdenes a miles de computadoras infectadas (bots) que llaman periódicamente al servidor.',
    impacto: 'Sistema nervioso de cualquier operación de malware a gran escala. Si se derriba, la botnet queda descabezada.',
    contencion: 'Bloqueo de dominios sospechosos via DNS y análisis de tráfico saliente para detectar patrones de beaconing.',
  },
  'Forense': {
    mecanismo: 'Recupera e investiga material en dispositivos digitales post-incidente para reconstruir los hechos e identificar al autor.',
    impacto: 'Vital para entender "cómo sucedió". Los informes forenses son base para juicios legales y mejora de defensas.',
    contencion: 'Backups de logs centralizados (SIEM) para evitar que el atacante borre sus huellas en el host infectado.',
  },
  'Keylogger': {
    mecanismo: 'Registra oculto cada pulsación del teclado capturando usuarios, contraseñas y mensajes privados del sistema infectado.',
    impacto: 'Herramienta clásica de espionaje y robo bancario. Se instala silenciosamente como parte de un troyano.',
    contencion: 'Teclados virtuales, gestores de contraseñas y detección de hooks a nivel OS que interceptan eventos de entrada.',
  },
  'No Pago': {
    mecanismo: 'Directriz que prohíbe pagar rescates a cibercriminales, enfocando recursos en recuperación via backups y resiliencia.',
    impacto: 'Pagar no garantiza la devolución de archivos y fomenta el crimen. FBI e Interpol recomiendan encarecidamente esta postura.',
    contencion: 'Arquitectura de backups impecable e inmutable que permita volver a operar sin la clave del atacante.',
  },
  'Payload': {
    mecanismo: 'Código específico que ejecuta una acción tras que un exploit abre una brecha: puede ser una shell remota, virus o script de exfiltración.',
    impacto: 'Frameworks como Metasploit permiten elegir entre cientos de payloads para demostrar vulnerabilidades en sistemas empresariales.',
    contencion: 'Prevención de ejecución en memoria, DEP (Data Execution Prevention) y ASLR (randomización del espacio de direcciones).',
  },
  'Ing. Inversa': {
    mecanismo: 'Desensambla software para entender su lógica interna, algoritmos y debilidades. Permite analizar cómo funciona el malware.',
    impacto: 'Fundamental contra malware. Permite encontrar kill switches en códigos maliciosos y desarrollar vacunas eficientes.',
    contencion: 'Ofuscación de código y empaquetamiento (packing) para hacer más costosa la tarea del analista o el hacker.',
  },
  'Rootkit': {
    mecanismo: 'Opera a nivel Kernel o Firmware para ocultar su presencia e inutilizar herramientas de diagnóstico estándar.',
    impacto: 'El "santo grial" del malware persistente. El sistema reporta lo que el atacante quiere, no la realidad real.',
    contencion: 'Secure Boot, verificación de integridad del kernel y escaneos forenses desde un medio externo confiable.',
  },
  'Spear Phishing': {
    mecanismo: 'Phishing altamente dirigido. El atacante usa OSINT para crear mensajes convincentes que parecen internos o de amigos íntimos.',
    impacto: 'Favorito de grupos APT para infiltrar gobiernos y corporaciones. Una persona clave comprometida = red entera expuesta.',
    contencion: 'Protección de correo con análisis de reputación y formación específica para personal de alto riesgo.',
  },
  'Tor': {
    mecanismo: 'Cifra y distribuye tráfico por nodos voluntarios globales ocultando la IP y ubicación del usuario ante cualquier observador.',
    impacto: 'Usado para privacidad legítima y por disidentes, pero intensamente por hackers para ocultar el origen de sus ataques.',
    contencion: 'Identificar nodos de salida de Tor conocidos en firewalls para bloquear accesos anónimos a servicios críticos.',
  },
  'XSS': {
    mecanismo: 'Inyecta scripts maliciosos en páginas web. El script se ejecuta en el navegador de la víctima robando cookies o redirigiendo.',
    impacto: 'Afecta millones de sitios web. Permite secuestrar cuentas sin que el usuario descargue nada.',
    contencion: 'Saneamiento de entradas, Content Security Policy (CSP) y codificación de salida para tratar datos como texto nunca como código.',
  },
  'WAF': {
    mecanismo: 'Cortafuegos de Capa 7 que inspecciona tráfico HTTP detalladamente. Identifica SQLi, XSS y ataques a la lógica web.',
    impacto: 'Protección definitiva para servidores web. Crea capa de filtrado que bloquea tráfico malicioso antes de la aplicación.',
    contencion: 'Ajuste fino de reglas (OWASP Top 10) con actualización automática para evitar falsos positivos en usuarios legítimos.',
  },
  'Backup': {
    mecanismo: 'Duplica datos en sistemas secundarios externos y desconectados. Herramienta de recuperación definitiva ante ransomware o desastres.',
    impacto: 'Sin backups probados, una empresa puede quedar fuera del negocio permanentemente tras un ataque de ransomware.',
    contencion: 'Regla 3-2-1: 3 copias, en 2 formatos diferentes, con 1 offline y desconectada de la red principal.',
  },
  'SQL Injection': {
    mecanismo: 'Inyecta comandos SQL en campos de entrada para interferir en consultas de la base de datos, robando o destruyendo datos.',
    impacto: 'Una de las vulnerabilidades más antiguas y destructivas. Ha causado filtraciones de miles de millones de registros personales.',
    contencion: 'Sentencias preparadas o consultas parametrizadas que tratan la entrada del usuario como datos, nunca como código ejecutable.',
  },
  'MFA': {
    mecanismo: 'Requiere dos o más pruebas de identidad: algo que sabes (contraseña), tienes (teléfono) o eres (huella dactilar).',
    impacto: 'Detiene el 99% de los ataques basados en robo de contraseñas. El atacante carece del segundo factor físico del usuario.',
    contencion: 'Preferir llaves físicas FIDO2 sobre SMS, los cuales pueden ser interceptados mediante SIM Swapping.',
  },
  'Hardening': {
    mecanismo: 'Reduce la superficie de ataque: deshabilita servicios innecesarios, cierra puertos, aplica mínimo privilegio y configura logs.',
    impacto: 'Un servidor endurecido es extremadamente difícil de comprometer incluso si el atacante entra a la red perimetral.',
    contencion: 'Plantillas de configuración segura (CIS Benchmarks) y monitoreo constante de cambios no autorizados en el sistema.',
  },
  'Fuzzing': {
    mecanismo: 'Inyecta datos inválidos, inesperados o aleatorios en entradas de una aplicación para provocar cuelgues o comportamientos anómalos.',
    impacto: 'Forma de descubrir zero-days antes que los hackers. Ayuda a asegurar sistemas contra colapsos imprevistos.',
    contencion: 'Validadores de entrada estrictos y manejo de excepciones robusto para evitar que datos malformados lleguen a capas críticas.',
  },
  'Botnet': {
    mecanismo: 'Red de dispositivos infectados ("zombis") controlados remotamente para acciones coordinadas masivas.',
    impacto: 'Multiplica la potencia de ataque de un solo individuo por millones. Base de ataques de fuerza bruta masivos y spam global.',
    contencion: 'Identificación de tráfico lateral inusual y monitorización de puertos de control de botnets conocidos.',
  },
  'Compliance': {
    mecanismo: 'Certifica que la infraestructura cumple con normativas legales (GDPR) o técnicas (ISO 27001, SOC2) mediante auditorías.',
    impacto: 'Vital para la confianza de clientes y para evitar multas gubernamentales masivas. Valida la postura de seguridad.',
    contencion: 'Automatización de la recolección de evidencia y mantenimiento de registros detallados para auditorías recurrentes.',
  },
  'SCADA': {
    mecanismo: 'Controla procesos industriales reales (electricidad, agua, fábricas) conectando software lógico con hardware físico.',
    impacto: 'Objetivos más críticos de la ciber-guerra. Un ataque exitoso puede causar apagones masivos o explosiones industriales.',
    contencion: 'Air-gapping físico completo, criptografía en protocolos industriales y monitorización de firmware de PLCs.',
  },
  'Criptografía': {
    mecanismo: 'Par de claves pública/privada: la pública cifra, la privada descifra. Permite distribución segura de secretos y firmas digitales.',
    impacto: 'Tecnología que hace posible el internet seguro. Permite comunicarse de forma privada sin intercambiar llaves previamente.',
    contencion: 'Claves privadas bajo resguardo absoluto, preferiblemente en hardware dedicado (HSM o tokens de seguridad físicos).',
  },
};

// ---- Card Data ----
const CARDS = [
  { id: 1, pack: 1, name: 'DDoS', cost: '4 CPU, 1 AW', type: 'attack', icon: '/vfx/ddos.svg', desc: 'Causa 3 DC y aplica [Saturado].', wiki: 'DDoS' },
  { id: 2, pack: 1, name: 'Firewall', cost: '3 AW', type: 'defense', icon: '/vfx/firewall.svg', desc: 'Coloca [Bloqueo] en casilla adyacente.', wiki: 'Firewall' },
  { id: 3, pack: 1, name: 'Nmap', cost: '2 AW', type: 'recon', icon: '/vfx/nmap.svg', desc: 'Revela 1 carta oponente y 1 tipo Unidad.', wiki: 'Nmap' },
  { id: 4, pack: 1, name: 'Troyano', cost: '5 CPU', type: 'attack', icon: '/vfx/trojan.svg', desc: 'Causa 3 DC. Si destruye, reemplaza con [Host Principal].', wiki: 'Troyano' },
  { id: 5, pack: 1, name: 'SSL/TLS', cost: '3 CPU', type: 'defense', icon: '/vfx/ssl.svg', desc: 'Unidad ignora próximo DC. Remueve [Exposed].', wiki: 'SSL/TLS' },
  { id: 6, pack: 1, name: 'Parche', cost: '2 AW', type: 'utility', icon: '/icons/icon_gear.svg', desc: 'Remueve estado negativo. Otorga +1 RL.', wiki: 'Parche' },
  { id: 7, pack: 1, name: 'DNS Cache', cost: '1 CPU, 2 AW', type: 'utility', icon: '/icons/icon_network.svg', desc: 'Mueve Unidad aliada 3 casillas. Ignora [Bloqueo].', wiki: 'DNS Cache' },
  { id: 8, pack: 1, name: 'MITM', cost: '5 CPU, 1 AW', type: 'attack', icon: '/vfx/mitm.svg', desc: 'Oponente revela mano y no juega Defensa. Aplica [Exposed].', wiki: 'MITM' },
  { id: 9, pack: 1, name: 'Ping', cost: '1 AW', type: 'utility', icon: '/vfx/ping.svg', desc: 'Mira siguiente carta del mazo o roba 1 Ataque extra.', wiki: 'Ping' },
  { id: 10, pack: 1, name: 'Reiniciar Sistema', cost: '3 CPU', type: 'defense', icon: '/icons/icon_gear.svg', desc: 'Cura 2 HP. Remueve estados negativos.', wiki: 'Reiniciar Sistema' },
  { id: 11, pack: 2, name: 'Gusano', cost: '6 CPU', type: 'attack', icon: '/vfx/worm.svg', desc: 'Causa 2 DC. Si sobrevive, aplica [Infectada] adyacente.', wiki: 'Gusano' },
  { id: 12, pack: 2, name: 'Aislamiento Red', cost: '4 CPU, 3 AW', type: 'defense', icon: '/icons/icon_shield.svg', desc: 'Aísla Fila/Columna. [Infectadas] no propagan/atacan.', wiki: 'Aislamiento Red' },
  { id: 13, pack: 2, name: 'Ransomware', cost: '7 CPU', type: 'attack', icon: '/vfx/ransomware.svg', desc: 'Aplica [Bloqueo de Archivos]. No usa Pasiva hasta "Pago".', wiki: 'Ransomware' },
  { id: 14, pack: 2, name: 'Phishing', cost: '3 AW', type: 'attack', icon: '/vfx/phishing.svg', desc: 'Oponente descarta 1 carta. Si es Defensa, robas 2.', wiki: 'Phishing' },
  { id: 15, pack: 2, name: 'Sandbox', cost: '4 CPU', type: 'defense', icon: '/vfx/sandbox.svg', desc: 'Unidad ignora efectos de Malware por 1 turno.', wiki: 'Sandbox' },
  { id: 16, pack: 2, name: 'Zero-Day', cost: '8 CPU', type: 'attack', icon: '/vfx/zeroday.svg', desc: 'Causa 5 DC, ignora RL. Un solo uso.', wiki: 'Zero-Day' },
  { id: 17, pack: 2, name: 'Proxy Inverso', cost: '2 AW, 2 CPU', type: 'defense', icon: '/vfx/proxy.svg', desc: 'Refleja primer DC de vuelta al atacante.', wiki: 'Proxy Inverso' },
  { id: 18, pack: 2, name: 'Sniffer', cost: '4 AW', type: 'recon', icon: '/vfx/sniffer.svg', desc: 'Roba 2 cartas. Si hay Ataque en mano, 1 DC a Núcleo.', wiki: 'Sniffer' },
  { id: 19, pack: 2, name: 'Honeypot', cost: '5 AW', type: 'defense', icon: '/vfx/honeypot.svg', desc: 'Coloca token [Trampa]. Unidad enemiga recibe 2 DC.', wiki: 'Honeypot' },
  { id: 20, pack: 2, name: 'Antivirus', cost: '3 CPU, 1 AW', type: 'defense', icon: '/vfx/antivirus.svg', desc: 'Destruye cualquier token [Infectada] en tablero.', wiki: 'Antivirus' },
  { id: 21, pack: 3, name: 'Hashcat', cost: '4 AW', type: 'attack', icon: '/vfx/hashcat.svg', desc: 'Adivina mano oponente. Si acierta 1, causa 2 DC.', wiki: 'Hashcat' },
  { id: 22, pack: 3, name: 'Actualización', cost: '4 CPU', type: 'utility', icon: '/icons/icon_gear.svg', desc: 'Elige Unidad. Si tiene estado negativo, remueve. +2 RL temp.', wiki: 'Actualización' },
  { id: 23, pack: 3, name: 'IP Spoofing', cost: '3 AW', type: 'attack', icon: '/vfx/ip_spoof.svg', desc: 'Juega siguiente Ataque como de Unidad adyacente oponente.', wiki: 'IP Spoofing' },
  { id: 24, pack: 3, name: 'VPN', cost: '4 CPU', type: 'utility', icon: '/vfx/vpn.svg', desc: 'Unidad es [Invisible] por 1 turno.', wiki: 'VPN' },
  { id: 25, pack: 3, name: 'Servidor HTTP', cost: '1 AW', type: 'utility', icon: '/vfx/http_server.svg', desc: 'Coloca token [Servicio] (+1 AW al inicio turno).', wiki: 'Servidor HTTP' },
  { id: 26, pack: 3, name: 'ARP Poisoning', cost: '3 AW', type: 'attack', icon: '/vfx/arp_poison.svg', desc: 'Unidades enemigas adyacentes a Hacker quedan [Fijado].', wiki: 'MITM' },
  { id: 27, pack: 3, name: 'IDS', cost: '3 CPU', type: 'defense', icon: '/vfx/ids.svg', desc: 'Si oponente juega Ataque, roba 1 carta.', wiki: 'IDS' },
  { id: 28, pack: 3, name: 'Lidar Activo', cost: '5 AW', type: 'recon', icon: '/vfx/lidar.svg', desc: 'Elige Fila/Columna: revela todas las cartas oponente.', wiki: 'Lidar Activo' },
  { id: 29, pack: 3, name: 'SSH', cost: '2 CPU', type: 'utility', icon: '/vfx/ssh.svg', desc: 'Mueve Hacker a cualquier Punto de Acceso aliado.', wiki: 'SSH' },
  { id: 30, pack: 3, name: 'Dict Attack', cost: '2 CPU', type: 'attack', icon: '/vfx/dict_attack.svg', desc: 'Adivina carta más costosa. Si acierta, 1 DC extra.', wiki: 'Dict Attack' },
  { id: 31, pack: 4, name: 'Spear Phishing', cost: '4 CPU', type: 'attack', icon: '/vfx/spear_phish.svg', desc: 'Causa 3 DC. Si oponente no tiene Utilidad, 1 DC extra.', wiki: 'Spear Phishing' },
  { id: 32, pack: 4, name: 'Keylogger', cost: '5 CPU', type: 'attack', icon: '/vfx/keylogger.svg', desc: 'Aplica [Registro]. Al inicio turno, roba 1 AW oponente.', wiki: 'Keylogger' },
  { id: 33, pack: 4, name: 'C&C', cost: '4 CPU, 4 AW', type: 'attack', icon: '/vfx/cnc.svg', desc: 'Coloca [C&C]. Unidades [Infectadas] ganan +1 HP por turno.', wiki: 'C&C' },
  { id: 34, pack: 4, name: 'XSS', cost: '4 AW', type: 'attack', icon: '/vfx/xss.svg', desc: 'Causa 2 DC a todas Unidades enemigas misma Fila Hacker.', wiki: 'XSS' },
  { id: 35, pack: 4, name: 'Rootkit', cost: '6 CPU', type: 'attack', icon: '/vfx/rootkit.svg', desc: 'Coloca [Persistencia]. No puede ser atacada o limpiada.', wiki: 'Rootkit' },
  { id: 36, pack: 4, name: 'Tor', cost: '4 AW', type: 'utility', icon: '/vfx/tor.svg', desc: 'Hacker se mueve 2 casillas extra. Ignora Bloqueo Firewall.', wiki: 'Tor' },
  { id: 37, pack: 4, name: 'Forense', cost: '5 CPU', type: 'utility', icon: '/vfx/forensics.svg', desc: 'Mira descarte oponente. Devuelve 1 Defensa a tu mano.', wiki: 'Forense' },
  { id: 38, pack: 4, name: 'Payload', cost: '5 CPU, 2 AW', type: 'attack', icon: '/vfx/payload.svg', desc: 'Causa 4 DC. Si destruye, Núcleo enemigo recibe 1 DC.', wiki: 'Payload' },
  { id: 39, pack: 4, name: 'Ing. Inversa', cost: '3 CPU', type: 'utility', icon: '/vfx/reverse_eng.svg', desc: 'Elige Ataque descarte enemigo: puedes jugarla (+2 costo).', wiki: 'Ing. Inversa' },
  { id: 40, pack: 4, name: 'No Pago', cost: '3 CPU', type: 'defense', icon: '/vfx/no_ransom.svg', desc: 'Si juegas después Ransomware, destruye [Bloqueo de Archivos].', wiki: 'No Pago' },
  { id: 41, pack: 5, name: 'WAF', cost: '4 CPU', type: 'defense', icon: '/vfx/waf.svg', desc: 'Reduce en 2 el daño de Ataques de Scripting (XSS, SQLi).', wiki: 'WAF' },
  { id: 42, pack: 5, name: 'Backup', cost: '6 AW', type: 'defense', icon: '/vfx/backup.svg', desc: 'Devuelve una Unidad destruida (no Núcleo) a tu mano.', wiki: 'Backup' },
  { id: 43, pack: 5, name: 'SQL Injection', cost: '6 CPU, 1 AW', type: 'attack', icon: '/vfx/sqli.svg', desc: 'Causa 4 DC. Si es Servidor, no puede jugar Defensa siguiente turno.', wiki: 'SQL Injection' },
  { id: 44, pack: 5, name: 'MFA', cost: '5 AW', type: 'defense', icon: '/vfx/mfa.svg', desc: 'Si Hacker es objetivo de Ataque, reduce el DC en 2.', wiki: 'MFA' },
  { id: 45, pack: 5, name: 'Hardening', cost: '4 CPU', type: 'defense', icon: '/vfx/hardening.svg', desc: 'Otorga +1 RL permanente (máximo 4).', wiki: 'Hardening' },
  { id: 46, pack: 5, name: 'Fuzzing', cost: '3 CPU, 2 AW', type: 'recon', icon: '/vfx/fuzzing.svg', desc: 'Elige Ataque/Defensa oponente. Si costo par, devuelve a mazo.', wiki: 'Fuzzing' },
  { id: 47, pack: 5, name: 'Botnet', cost: '7 CPU', type: 'attack', icon: '/vfx/botnet.svg', desc: 'Causa 2 DC a todas las Unidades enemigas en tablero.', wiki: 'Botnet' },
  { id: 48, pack: 5, name: 'Criptografía', cost: '5 AW', type: 'defense', icon: '/vfx/crypto.svg', desc: 'Unidad no puede ser objetivo de Reconocimiento (2 turnos).', wiki: 'Criptografía' },
  { id: 49, pack: 5, name: 'Compliance', cost: '4 CPU, 1 AW', type: 'utility', icon: '/vfx/compliance.svg', desc: 'Roba 1 carta. Si es Defensa, revela mano oponente.', wiki: 'Compliance' },
  { id: 50, pack: 5, name: 'SCADA', cost: '5 CPU', type: 'utility', icon: '/vfx/scada.svg', desc: 'Coloca Unidad de Control (+1 HP a Núcleo al inicio turno).', wiki: 'SCADA' },
];

// ---- Type colors ----
const TYPE_FILTER = {
  attack: 'invert(50%) sepia(100%) saturate(4000%) hue-rotate(320deg)',
  defense: 'invert(75%) sepia(80%) saturate(400%) hue-rotate(160deg)',
  utility: 'invert(90%) sepia(100%) saturate(800%) hue-rotate(10deg)',
  recon: 'invert(60%) sepia(100%) saturate(1000%) hue-rotate(230deg)',
};
const TYPE_LABEL = { attack: 'Ataque', defense: 'Defensa', utility: 'Utilidad', recon: 'Reconocimiento' };

// ---- Modal ----
function createModal() {
  const modal = document.createElement('div');
  modal.id = 'card-modal';
  modal.className = 'card-modal-overlay';
  modal.innerHTML = `
    <div class="card-modal-box">
      <button class="modal-close" id="modal-close">✕</button>
      <div class="modal-header">
        <div class="modal-icon-wrap" id="modal-icon-wrap"></div>
        <div class="modal-title-group">
          <div class="modal-id" id="modal-id"></div>
          <h2 class="modal-name" id="modal-name"></h2>
          <div class="modal-type-badge" id="modal-type-badge"></div>
        </div>
      </div>
      <div class="modal-cost" id="modal-cost"></div>
      <div class="modal-effect">
        <div class="modal-section-label">
          <img src="/svg-icons/icon_lightning.svg" class="inline-icon color-green" alt=""> EFECTO EN JUEGO
        </div>
        <p id="modal-effect-text"></p>
      </div>
      <div class="modal-wiki" id="modal-wiki">
        <div class="modal-wiki-block">
          <div class="modal-section-label">
            <img src="/svg-icons/icon_gear.svg" class="inline-icon color-green" alt=""> MECANISMO TÉCNICO
          </div>
          <p id="modal-mecanismo"></p>
        </div>
        <div class="modal-wiki-block">
          <div class="modal-section-label">
            <img src="/svg-icons/icon_explosion.svg" class="inline-icon color-red" alt=""> CONTEXTO E IMPACTO
          </div>
          <p id="modal-impacto"></p>
        </div>
        <div class="modal-wiki-block">
          <div class="modal-section-label">
            <img src="/svg-icons/icon_shield.svg" class="inline-icon color-cyan" alt=""> LÓGICA DE CONTENCIÓN
          </div>
          <p id="modal-contencion"></p>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

function openModal(card) {
  const modal = document.getElementById('card-modal');
  const w = WIKI[card.wiki] || null;
  const iconFilter = TYPE_FILTER[card.type] || TYPE_FILTER.utility;

  document.getElementById('modal-id').textContent = `#${String(card.id).padStart(2,'0')} · Pack ${card.pack}`;
  document.getElementById('modal-name').textContent = card.name;

  const typeBadge = document.getElementById('modal-type-badge');
  typeBadge.textContent = TYPE_LABEL[card.type] || card.type;
  typeBadge.className = `modal-type-badge type-badge-${card.type}`;

  document.getElementById('modal-icon-wrap').innerHTML =
    `<img src="${card.icon}" alt="${card.name}" style="filter:${iconFilter}" onerror="this.style.display='none'" />`;

  document.getElementById('modal-cost').innerHTML =
    card.cost.split(',').map(c => `<span class="modal-cost-chip">${c.trim()}</span>`).join('');

  document.getElementById('modal-effect-text').textContent = card.desc;

  const wikiSection = document.getElementById('modal-wiki');
  if (w) {
    document.getElementById('modal-mecanismo').textContent = w.mecanismo;
    document.getElementById('modal-impacto').textContent = w.impacto;
    document.getElementById('modal-contencion').textContent = w.contencion;
    wikiSection.style.display = 'block';
  } else {
    wikiSection.style.display = 'none';
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('card-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// ---- Render Cards ----
function renderCards(packFilter) {
  const grid = document.getElementById('cards-grid');
  if (!grid) return;
  const filtered = packFilter === 'all' ? CARDS : CARDS.filter(c => c.pack === parseInt(packFilter));
  grid.innerHTML = '';
  filtered.forEach((card, i) => {
    const el = document.createElement('div');
    const typeClass = ['attack','defense','utility','recon'].includes(card.type) ? card.type : 'utility';
    el.className = `card-item type-${typeClass}`;
    el.style.animationDelay = `${(i % 20) * 30}ms`;
    const iconFilter = TYPE_FILTER[card.type] || TYPE_FILTER.utility;
    const hasWiki = !!WIKI[card.wiki];
    el.innerHTML = `
      <div class="card-type-badge"></div>
      ${hasWiki ? '<div class="card-wiki-indicator" title="Ver información técnica"><img src="/svg-icons/icon_book.svg" alt="Lore"></div>' : ''}
      <div class="card-icon-wrap">
        <img src="${card.icon}" alt="${card.name}" loading="lazy" style="filter:${iconFilter}" onerror="this.style.display='none'" />
      </div>
      <div class="card-id">#${String(card.id).padStart(2,'0')} P${card.pack}</div>
      <div class="card-name">${card.name}</div>
      <div class="card-cost">
        ${card.cost.includes('CPU') ? `<span class="cost-cpu">⬡ ${card.cost.match(/(\d+) CPU/)?.[1]} CPU</span>` : ''}
        ${card.cost.includes('AW') ? `<span class="cost-aw">⬢ ${card.cost.match(/(\d+) AW/)?.[1]} AW</span>` : ''}
      </div>
      <div class="card-desc">${card.desc}</div>`;
    el.addEventListener('click', () => openModal(card));
    grid.appendChild(el);
  });
}

// ---- Pack Tabs ----
function initPackTabs() {
  const tabs = document.querySelectorAll('.pack-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCards(tab.dataset.pack);
    });
  });
  renderCards('all');
}

// ---- Particles ----
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = p.style.height = `${Math.random() * 2 + 1}px`;
    p.style.animationDuration = `${Math.random() * 6 + 4}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    if (Math.random() < 0.3) p.style.background = '#00e5ff';
    else if (Math.random() < 0.5) p.style.background = '#ff1744';
    container.appendChild(p);
  }
}

// ---- Navbar ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
  toggle?.addEventListener('click', () => links?.classList.toggle('open'));
  links?.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ---- Footer Terminal ----
function initTerminal() {
  const el = document.getElementById('footer-terminal-text');
  if (!el) return;
  const messages = [
    '> system.boot("hackwars_v1.0")',
    '> loading protocol_cards...',
    '> 50 cartas loaded OK',
    '> wiki_database.md parsed',
    '> waiting for players...',
  ];
  let msgIdx = 0, charIdx = 0, typing = true;
  const type = () => {
    const msg = messages[msgIdx];
    if (typing) {
      el.textContent = msg.slice(0, ++charIdx);
      if (charIdx >= msg.length) { typing = false; setTimeout(type, 2000); return; }
    } else {
      el.textContent = msg.slice(0, --charIdx);
      if (charIdx === 0) { typing = true; msgIdx = (msgIdx + 1) % messages.length; }
    }
    setTimeout(type, typing ? 60 : 25);
  };
  type();
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const els = document.querySelectorAll('.feature-card, .concept-card, .rm-phase, .phase, .resource-item, .role-card, .tech-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ${i * 0.06}s ease, transform 0.5s ${i * 0.06}s ease`;
    observer.observe(el);
  });
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initNavbar();
  createModal();
  initPackTabs();
  initTerminal();
  initScrollReveal();
});
