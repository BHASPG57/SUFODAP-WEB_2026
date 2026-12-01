# ==============================================================================
# Gestor Interactivo de Tienda SUFODAP v2.0 (Ruby CLI + DevOps)
# Ejecutar con: ruby scripts/gestor_sufodap.rb
# ==============================================================================

RUTA_CATALOGO = "js/catalogo-destacado.js"

# Helper: Formatea un número entero a pesos colombianos (ej. 1450000 -> "$1.450.000")
def formatear_cop(numero)
  texto = numero.to_i.to_s.reverse.gsub(/(\d{3})(?=\d)/, '\\1.').reverse
  "$#{texto}"
end

# 1. Actualizar precio de un producto
def actualizar_precio
  unless File.exist?(RUTA_CATALOGO)
    puts "❌ No se encontró #{RUTA_CATALOGO}"
    return
  end

  print "\n🔍 Escribe parte del nombre del producto (ej. RTX 4060 o G502): "
  busqueda = gets.chomp.strip

  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques = contenido.scan(/\{[^{}]*nombre:\s*"[^"]+"[^{}]*\}/m)

  coincidencias = bloques.select do |b|
    nombre = b[/nombre:\s*"([^"]+)"/, 1]
    nombre && nombre.downcase.include?(busqueda.downcase)
  end

  if coincidencias.empty?
    puts "⚠️ No encontré ningún producto con '#{busqueda}'."
    return
  end

  puts "\nProductos encontrados:"
  coincidencias.each_with_index do |bloque, index|
    nombre = bloque[/nombre:\s*"([^"]+)"/, 1]
    precio = bloque[/precio:\s*"([^"]+)"/, 1]
    puts "  [#{index + 1}] #{nombre} (Actual: #{precio})"
  end

  print "\nElige el número del producto a editar (o 0 para cancelar): "
  opcion = gets.chomp.to_i
  return if opcion <= 0 || opcion > coincidencias.size

  bloque_viejo = coincidencias[opcion - 1]
  nombre_sel   = bloque_viejo[/nombre:\s*"([^"]+)"/, 1]

  print "💰 Escribe el nuevo precio para '#{nombre_sel}' (ej. $1.450.000): "
  nuevo_precio = gets.chomp.strip

  bloque_nuevo = bloque_viejo.sub(/precio:\s*"[^"]+"/, "precio: \"#{nuevo_precio}\"")
  File.write(RUTA_CATALOGO, contenido.sub(bloque_viejo, bloque_nuevo), encoding: "UTF-8")

  puts "✅ ¡Listo! Precio de '#{nombre_sel}' actualizado a #{nuevo_precio}."
end

# 2. Armador rápido de cotización PC para WhatsApp
def armar_cotizacion
  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques = contenido.scan(/\{[^{}]*nombre:\s*"[^"]+"[^{}]*\}/m)

  carrito = []

  loop do
    print "\n🧩 Busca componente para agregar (o escribe 'fin' para terminar): "
    termino = gets.chomp.strip
    break if termino.downcase == "fin" || termino.empty?

    resultados = bloques.select do |b|
      b[/nombre:\s*"([^"]+)"/, 1].downcase.include?(termino.downcase)
    end

    if resultados.empty?
      puts "⚠️ Sin coincidencias para '#{termino}'."
      next
    end

    resultados.first(8).each_with_index do |b, i|
      puts "  [#{i + 1}] #{b[/nombre:\s*"([^"]+)"/, 1]} (#{b[/precio:\s*"([^"]+)"/, 1]})"
    end

    print "Selecciona número (0 para omitir): "
    idx = gets.chomp.to_i
    next if idx <= 0 || idx > [resultados.size, 8].min

    elegido = resultados[idx - 1]
    nombre = elegido[/nombre:\s*"([^"]+)"/, 1]
    precio_txt = elegido[/precio:\s*"([^"]+)"/, 1]

    # Extrae solo los dígitos del precio si ya tiene valor numérico
    valor_num = precio_txt.gsub(/\D/, "").to_i
    if valor_num == 0
      print "💵 Este ítem dice '#{precio_txt}'. Ingresa el valor en pesos para calcular (solo números, ej. 450000): "
      valor_num = gets.chomp.gsub(/\D/, "").to_i
    end

    carrito << { nombre: nombre, valor: valor_num }
    puts "➕ Agregado: #{nombre} (#{formatear_cop(valor_num)})"
  end

  return if carrito.empty?

  total = carrito.sum { |item| item[:valor] }

  puts "\n=========================================="
  puts "📋 COTIZACIÓN LISTA PARA COPIAR A WHATSAPP:"
  puts "=========================================="
  puts "*COTIZACIÓN SUFODAP*"
  carrito.each do |item|
    puts "• #{item[:nombre]}: #{formatear_cop(item[:valor])}"
  end
  puts "\n*TOTAL ESTIMADO:* #{formatear_cop(total)}"
  puts "_Precios sujetos a disponibilidad y TRM del día. Envíos a Bogotá y toda Colombia._"
  puts "==========================================\n"
end

# 3. Auditar imágenes y enlaces en todos los HTML
def auditar_web
  puts "\n🔎 Auditando archivos HTML e imágenes..."

  # Dir.glob("*.html") busca todos los archivos .html en la carpeta raíz
  Dir.glob("*.html").each do |archivo|
    html = File.read(archivo, encoding: "UTF-8")

    # Revisar si quedaron claves de ejemplo de Firebase
    if html.include?("TU_API_KEY")
      puts "  ⚠️  #{archivo}: Aún tiene 'TU_API_KEY' sin reemplazar."
    end

    # Revisar rutas locales en src="..." y href="..."
    rutas = html.scan(/(?:src|href)="([^"]+)"/).flatten
    rotas = rutas.select do |r|
      next false if r.start_with?("http", "mailto:", "tel:", "#", "javascript:") || r.include?("${")
      limpia = r.split("?").first
      !limpia.empty? && !File.exist?(limpia)
    end

    if rotas.empty?
      puts "  ✅ #{archivo}: Todos los enlaces e imágenes locales están correctos."
    else
      puts "  ❌ #{archivo}: Rutas no encontradas -> #{rotas.uniq.join(', ')}"
    end
  end

  # Resumen de fotos del catálogo
  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques = contenido.scan(/\{[^{}]*imagen:\s*"[^"]+"[^{}]*\}/m)
  con_foto = bloques.count { |b| File.exist?(b[/imagen:\s*"([^"]+)"/, 1]) }
  puts "\n📸 Fotos de productos en tienda: #{con_foto} reales / #{bloques.size - con_foto} con logo provisional."
end

# 4. Generar sitemap.xml y robots.txt para SEO en Google
def generar_seo
  dominio = "https://www.sufodap.com"
  paginas = [
    { url: "/",               prioridad: "1.0" },
    { url: "/tienda.html",    prioridad: "0.9" },
    { url: "/shop.html",      prioridad: "0.9" },
    { url: "/proyectos.html", prioridad: "0.8" },
    { url: "/contact.html",   prioridad: "0.8" }
  ]

  fecha_hoy = Time.now.strftime("%Y-%m-%d")

  xml = <<~XML
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  XML

  paginas.each do |pag|
    xml += <<~ITEM
      <url>
        <loc>#{dominio}#{pag[:url]}</loc>
        <lastmod>#{fecha_hoy}</lastmod>
        <priority>#{pag[:prioridad]}</priority>
      </url>
    ITEM
  end
  xml += "</urlset>\n"

  robots = <<~TXT
    User-agent: *
    Allow: /
    Disallow: /admin.html
    Disallow: /scripts/

    Sitemap: #{dominio}/sitemap.xml
  TXT

  File.write("sitemap.xml", xml, encoding: "UTF-8")
  File.write("robots.txt", robots, encoding: "UTF-8")
  puts "\n🗺️ ¡Archivos 'sitemap.xml' y 'robots.txt' generados correctamente!"
end

# 5. Deploy automático a GitHub Pages desde Ruby
def publicar_github
  puts "\n🚀 Preparando publicación en GitHub..."
  system("git status -s")

  print "\nEscribe un mensaje para este cambio (ej. Actualiza precios y fotos): "
  mensaje = gets.chomp.strip
  mensaje = "Actualizacion web SUFODAP #{Time.now.strftime('%Y-%m-%d %H:%M')}" if mensaje.empty?

  # system() ejecuta comandos del sistema operativo directamente desde Ruby
  if system("git add .") && system("git commit -m \"#{mensaje}\"") && system("git push origin main")
    puts "\n✅ ¡Publicado en GitHub! Tu página se actualizará en ~1 minuto."
  else
    puts "\n⚠️ No hubo cambios nuevos para subir o ocurrió un aviso en Git."
  end
end

# ==============================================================================
# Menú Principal
# ==============================================================================
loop do
  puts "\n=========================================="
  puts "     🛠️  PANEL RUBY v2.0 - SUFODAP"
  puts "=========================================="
  puts "1. Actualizar precio de un producto"
  puts "2. Armar cotización rápida para WhatsApp"
  puts "3. Auditar HTML, enlaces y fotos"
  puts "4. Generar sitemap.xml y robots.txt (SEO)"
  puts "5. Subir cambios a GitHub (Deploy)"
  puts "6. Salir"
  print "Selecciona una opción (1-6): "

  case gets.chomp
  when "1" then actualizar_precio
  when "2" then armar_cotizacion
  when "3" then auditar_web
  when "4" then generar_seo
  when "5" then publicar_github
  when "6"
    puts "👋 ¡Hasta luego!"
    break
  else
    puts "❌ Opción no válida."
  end
end