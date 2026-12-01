# ==============================================================================
# Gestor Interactivo SUFODAP (scripts/gestorsufo.rb)
# Ejecutar con: ruby scripts/gestorsufo.rb
# ==============================================================================

require "json"
require "fileutils"

RUTA_CATALOGO  = "js/catalogo-destacado.js"
CARPETA_COTIZ  = "scripts/cotizaciones"
ARCHIVO_HIST   = "scripts/historial_cotizaciones.json"
ARCHIVO_FOTOS  = "scripts/fotos_pendientes.txt"

def formatear_cop(numero)
  texto = numero.to_i.to_s.reverse.gsub(/(\d{3})(?=\d)/, '\\1.').reverse
  "$#{texto}"
end

# ==============================================================================
# CLASE COTIZACION
# ==============================================================================
class Cotizacion
  attr_accessor :codigo, :fecha, :cliente, :ciudad, :items, :envio, :armado, :descuento

  def initialize(cliente, ciudad)
    @codigo    = "COT-#{Time.now.strftime('%Y%m%d-%H%M')}"
    @fecha     = Time.now.strftime("%d/%m/%Y %I:%M %p")
    @cliente   = cliente.empty? ? "Cliente General" : cliente
    @ciudad    = ciudad.empty? ? "Bogotá" : ciudad
    @items     = []
    @envio     = 0
    @armado    = 0
    @descuento = 0
  end

  def agregar_item(nombre, cantidad, precio_venta, costo_proveedor = 0)
    @items << {
      nombre: nombre,
      cantidad: cantidad,
      precio_venta: precio_venta,
      costo_proveedor: costo_proveedor,
      subtotal_venta: cantidad * precio_venta,
      subtotal_costo: cantidad * costo_proveedor
    }
  end

  def subtotal_productos
    @items.sum { |i| i[:subtotal_venta] }
  end

  def total_final
    subtotal_productos + @envio + @armado - @descuento
  end

  def ganancia_estimada
    costo_total = @items.sum { |i| i[:subtotal_costo] }
    return nil if costo_total == 0

    (subtotal_productos - @descuento) - costo_total
  end

  def generar_texto_whatsapp
    lineas = []
    lineas << "*COTIZACIÓN OFICIAL SUFODAP* 🖥️"
    lineas << "*Ref:* #{@codigo} | *Fecha:* #{@fecha}"
    lineas << "*Cliente:* #{@cliente} (#{@ciudad})"
    lineas << "----------------------------------"

    @items.each do |item|
      prefijo = item[:cantidad] > 1 ? "#{item[:cantidad]}x " : "• "
      lineas << "#{prefijo}#{item[:nombre]}: *#{formatear_cop(item[:subtotal_venta])}*"
    end

    lineas << "----------------------------------"
    lineas << "Subtotal componentes: #{formatear_cop(subtotal_productos)}"
    lineas << "Ensamble y configuración: #{formatear_cop(@armado)}" if @armado > 0
    lineas << "Envío asegurado (#{@ciudad}): #{formatear_cop(@envio)}" if @envio > 0
    lineas << "Descuento aplicado: -#{formatear_cop(@descuento)}" if @descuento > 0
    lineas << "*TOTAL A PAGAR: #{formatear_cop(total_final)}*"
    lineas << ""
    lineas << "_Precios sujetos a disponibilidad de inventario y TRM del día._"
    lineas << "_WhatsApp: +57 323 2661925 | www.sufodap.com_"

    lineas.join("\n")
  end

  def exportar_html
    FileUtils.mkdir_p(CARPETA_COTIZ)
    ruta_archivo = "#{CARPETA_COTIZ}/#{@codigo}.html"

    filas_html = @items.map do |item|
      <<~HTML
        <tr>
          <td style="text-align:center;">#{item[:cantidad]}</td>
          <td>#{item[:nombre]}</td>
          <td style="text-align:right;">#{formatear_cop(item[:precio_venta])}</td>
          <td style="text-align:right; font-weight:bold;">#{formatear_cop(item[:subtotal_venta])}</td>
        </tr>
      HTML
    end.join

    html = <<~HTML
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="utf-8">
        <title>Cotización #{@codigo} - SUFODAP</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #222; margin: 40px; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #d90429; padding-bottom: 15px; }
          .header img { max-height: 65px; }
          .meta { text-align: right; font-size: 14px; }
          .cliente-box { background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d90429; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th { background: #1c1d1f; color: #fff; padding: 10px; text-align: left; font-size: 13px; }
          td { padding: 10px; border-bottom: 1px solid #e0e0e0; font-size: 14px; }
          .totales { width: 320px; margin-left: auto; margin-top: 20px; }
          .totales td { border: none; padding: 6px 10px; }
          .total-final { background: #d90429; color: #fff; font-size: 16px; font-weight: bold; }
          .footer { margin-top: 40px; font-size: 12px; color: #666; text-align: center; border-top: 1px solid #ddd; padding-top: 15px; }
          @media print { .no-print { display: none; } }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom:15px; text-align:right;">
          <button onclick="window.print()" style="background:#d90429; color:#fff; border:none; padding:10px 18px; border-radius:6px; cursor:pointer; font-weight:bold;">
            🖨️ Imprimir o Guardar como PDF
          </button>
        </div>
        <div class="header">
          <div>
            <img src="../../images/logo.png" alt="SUFODAP">
            <div style="font-size:12px; color:#555; margin-top:4px;">Hardware, PC Gamer y Servicio Técnico Especializado</div>
          </div>
          <div class="meta">
            <strong style="font-size:18px; color:#d90429;">#{@codigo}</strong><br>
            Fecha: #{@fecha}<br>
            Bogotá D.C., Colombia
          </div>
        </div>

        <div class="cliente-box">
          <strong>Cliente:</strong> #{@cliente}  | 
          <strong>Ciudad / Entrega:</strong> #{@ciudad}
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:60px; text-align:center;">Cant.</th>
              <th>Descripción del Componente / Servicio</th>
              <th style="width:130px; text-align:right;">Valor Unit.</th>
              <th style="width:140px; text-align:right;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            #{filas_html}
          </tbody>
        </table>

        <table class="totales">
          <tr><td>Subtotal:</td><td style="text-align:right;">#{formatear_cop(subtotal_productos)}</td></tr>
          #{@armado > 0 ? "<tr><td>Ensamble y Pruebas:</td><td style='text-align:right;'>#{formatear_cop(@armado)}</td></tr>" : ""}
          #{@envio > 0 ? "<tr><td>Envío Asegurado:</td><td style='text-align:right;'>#{formatear_cop(@envio)}</td></tr>" : ""}
          #{@descuento > 0 ? "<tr><td>Descuento:</td><td style='text-align:right; color:green;'>-#{formatear_cop(@descuento)}</td></tr>" : ""}
          <tr class="total-final"><td>TOTAL COP:</td><td style="text-align:right;">#{formatear_cop(total_final)}</td></tr>
        </table>

        <div class="footer">
          <strong>SUFODAP Colombia</strong> • WhatsApp: +57 323 2661925 • Tel: +57 317 577 5902 • sufodapstore@gmail.com<br>
          Cotización válida por 48 horas. Sujeta a disponibilidad de inventario y variación de TRM.
        </div>
      </body>
      </html>
    HTML

    File.write(ruta_archivo, html, encoding: "UTF-8")
    ruta_archivo
  end

  def guardar_en_historial
    historial = File.exist?(ARCHIVO_HIST) ? JSON.parse(File.read(ARCHIVO_HIST, encoding: "UTF-8")) : []

    historial << {
      codigo: @codigo,
      fecha: @fecha,
      cliente: @cliente,
      ciudad: @ciudad,
      total: total_final,
      ganancia: ganancia_estimada,
      items: @items
    }

    File.write(ARCHIVO_HIST, JSON.pretty_generate(historial), encoding: "UTF-8")
  end
end

# ==============================================================================
# FUNCIONES DEL MENÚ
# ==============================================================================

def armar_cotizacion_pro
  unless File.exist?(RUTA_CATALOGO)
    puts "❌ No se encontró #{RUTA_CATALOGO}"
    return
  end

  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques   = contenido.scan(/\{[^{}]*nombre:\s*"[^"]+"[^{}]*\}/m)

  puts "\n📝 NUEVA COTIZACIÓN SUFODAP"
  print "Nombre del cliente (Enter para 'Cliente General'): "
  cliente = gets.chomp.strip
  print "Ciudad de entrega (Enter para 'Bogotá'): "
  ciudad = gets.chomp.strip

  cot = Cotizacion.new(cliente, ciudad)

  loop do
    print "\n🔍 Buscar componente (o escribe 'fin' para cerrar ítems): "
    termino = gets.chomp.strip
    break if termino.downcase == "fin" || termino.empty?

    resultados = bloques.select do |b|
      b[/nombre:\s*"([^"]+)"/, 1].downcase.include?(termino.downcase)
    end

    if resultados.empty?
      puts "⚠️ No hay coincidencias en catálogo. ¿Quieres agregarlo manualmente? (s/n): "
      if gets.chomp.downcase == "s"
        print "Nombre exacto del producto: "
        nom_manual = gets.chomp.strip
        print "Cantidad: "
        cant = [gets.chomp.to_i, 1].max
        print "Precio de venta unitario (solo números): "
        p_venta = gets.chomp.gsub(/\D/, "").to_i
        print "Costo proveedor unitario (opcional, Enter para omitir): "
        p_costo = gets.chomp.gsub(/\D/, "").to_i
        cot.agregar_item(nom_manual, cant, p_venta, p_costo)
        puts "✅ Agregado: #{cant}x #{nom_manual}"
      end
      next
    end

    resultados.first(8).each_with_index do |b, i|
      puts "  [#{i + 1}] #{b[/nombre:\s*"([^"]+)"/, 1]} (#{b[/precio:\s*"([^"]+)"/, 1]})"
    end

    print "Selecciona número (0 para cancelar búsqueda): "
    idx = gets.chomp.to_i
    next if idx <= 0 || idx > [resultados.size, 8].min

    elegido    = resultados[idx - 1]
    nombre     = elegido[/nombre:\s*"([^"]+)"/, 1]
    precio_txt = elegido[/precio:\s*"([^"]+)"/, 1]

    print "Cantidad (Enter para 1): "
    cant_input = gets.chomp.strip
    cantidad   = cant_input.empty? ? 1 : [cant_input.to_i, 1].max

    valor_num = precio_txt.gsub(/\D/, "").to_i
    if valor_num == 0
      print "💵 Este ítem dice '#{precio_txt}'. Precio venta unitario (solo números): "
      valor_num = gets.chomp.gsub(/\D/, "").to_i
    else
      print "💵 Precio actual #{formatear_cop(valor_num)}. Enter para dejarlo o escribe otro valor: "
      nuevo_v = gets.chomp.gsub(/\D/, "").to_i
      valor_num = nuevo_v if nuevo_v > 0
    end

    print "🔒 Costo proveedor unitario para calcular tu margen (Enter para omitir): "
    costo_num = gets.chomp.gsub(/\D/, "").to_i

    cot.agregar_item(nombre, cantidad, valor_num, costo_num)
    puts "➕ Agregado: #{cantidad}x #{nombre} -> #{formatear_cop(cantidad * valor_num)}"
  end

  return if cot.items.empty?

  print "\n🔧 ¿Cobrar ensamble / instalación? (solo números, Enter para $0): "
  cot.armado = gets.chomp.gsub(/\D/, "").to_i

  print "🚚 ¿Valor de envío? (solo números, Enter para $0): "
  cot.envio = gets.chomp.gsub(/\D/, "").to_i

  print "🏷️ ¿Aplicar algún descuento? (solo números, Enter para $0): "
  cot.descuento = gets.chomp.gsub(/\D/, "").to_i

  cot.guardar_en_historial
  ruta_html = cot.exportar_html

  puts "\n=========================================="
  puts cot.generar_texto_whatsapp
  puts "=========================================="
  if cot.ganancia_estimada
    puts "💰 GANANCIA NETA ESTIMADA (Solo visible para ti): #{formatear_cop(cot.ganancia_estimada)}"
  end
  puts "📄 Documento listo para PDF guardado en: #{ruta_html}"
  puts "🗂️ Guardado en historial: #{ARCHIVO_HIST}"
end

def ver_historial_cotizaciones
  unless File.exist?(ARCHIVO_HIST)
    puts "\n📭 Aún no has generado cotizaciones guardadas."
    return
  end

  historial = JSON.parse(File.read(ARCHIVO_HIST, encoding: "UTF-8"))
  puts "\n=========================================="
  puts "   📚 HISTORIAL DE COTIZACIONES (#{historial.size})"
  puts "=========================================="

  historial.last(10).reverse.each do |c|
    ganancia_txt = c["ganancia"] ? " | Ganancia: #{formatear_cop(c['ganancia'])}" : ""
    puts "• [#{c['codigo']}] #{c['fecha']} - #{c['cliente']} (#{c['ciudad']})"
    puts "  Total: #{formatear_cop(c['total'])}#{ganancia_txt} (#{c['items'].size} ítems)"
  end
end

def actualizar_precio
  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques   = contenido.scan(/\{[^{}]*nombre:\s*"[^"]+"[^{}]*\}/m)

  print "\n🔍 Parte del nombre del producto: "
  busqueda = gets.chomp.strip
  coincidencias = bloques.select { |b| b[/nombre:\s*"([^"]+)"/, 1].downcase.include?(busqueda.downcase) }

  if coincidencias.empty?
    puts "⚠️ Sin resultados."
    return
  end

  coincidencias.each_with_index do |b, i|
    puts "  [#{i + 1}] #{b[/nombre:\s*"([^"]+)"/, 1]} (#{b[/precio:\s*"([^"]+)"/, 1]})"
  end

  print "Número a editar (0 cancelar): "
  op = gets.chomp.to_i
  return if op <= 0 || op > coincidencias.size

  viejo  = coincidencias[op - 1]
  nombre = viejo[/nombre:\s*"([^"]+)"/, 1]
  print "Nuevo precio (ej. $1.250.000): "
  nuevo_precio = gets.chomp.strip

  nuevo = viejo.sub(/precio:\s*"[^"]+"/, "precio: \"#{nuevo_precio}\"")
  File.write(RUTA_CATALOGO, contenido.sub(viejo, nuevo), encoding: "UTF-8")
  puts "✅ Actualizado: #{nombre} -> #{nuevo_precio}"
end

# Auditoría unificada: revisa enlaces HTML + genera lista de fotos pendientes
def auditar_web_y_fotos
  puts "\n🔎 1. AUDITANDO ENLACES Y CONFIGURACIÓN EN HTML..."
  Dir.glob("*.html").each do |archivo|
    html = File.read(archivo, encoding: "UTF-8")
    puts "  ⚠️  #{archivo}: Tiene 'TU_API_KEY' sin reemplazar." if html.include?("TU_API_KEY")

    rutas = html.scan(/(?:src|href)="([^"]+)"/).flatten
    rotas = rutas.select do |r|
      next false if r.start_with?("http", "mailto:", "tel:", "#", "javascript:") || r.include?("${")
      limpia = r.split("?").first
      !limpia.empty? && !File.exist?(limpia)
    end
    puts rotas.empty? ? "  ✅ #{archivo}: OK" : "  ❌ #{archivo}: Faltan -> #{rotas.uniq.join(', ')}"
  end

  puts "\n📸 2. AUDITANDO IMÁGENES DEL CATÁLOGO..."
  unless File.exist?(RUTA_CATALOGO)
    puts "❌ No se encontró #{RUTA_CATALOGO}"
    return
  end

  contenido = File.read(RUTA_CATALOGO, encoding: "UTF-8")
  bloques   = contenido.scan(/\{[^{}]*imagen:\s*"[^"]+"[^{}]*\}/m)

  encontradas = []
  faltantes   = []

  bloques.each do |bloque|
    nombre    = bloque[/nombre:\s*"([^"]+)"/, 1] || "Sin nombre"
    categoria = bloque[/categoria:\s*"([^"]+)"/, 1] || "Sin categoría"
    imagen    = bloque[/imagen:\s*"([^"]+)"/, 1]

    if File.exist?(imagen)
      encontradas << { nombre: nombre, categoria: categoria, imagen: imagen }
    else
      faltantes << { nombre: nombre, categoria: categoria, imagen: imagen }
    end
  end

  puts "  • Total productos en catálogo : #{bloques.size}"
  puts "  ✅ Con foto real cargada      : #{encontradas.size}"
  puts "  ⚠️  Con logo provisional      : #{faltantes.size}"

  File.open(ARCHIVO_FOTOS, "w", encoding: "UTF-8") do |archivo|
    archivo.puts "LISTA DE IMÁGENES PENDIENTES POR SUBIR (#{faltantes.size} en total)"
    archivo.puts "Guarda cada imagen con el nombre y carpeta exacta que aparece abajo:\n\n"

    faltantes.group_by { |item| item[:categoria] }.each do |categoria, lista|
      archivo.puts "=== #{categoria.upcase} (#{lista.size}) ==="
      lista.each do |item|
        archivo.puts "  [ ] #{item[:nombre]}"
        archivo.puts "      Ruta esperada: #{item[:imagen]}"
      end
      archivo.puts ""
    end
  end

  puts "  📄 Lista actualizada guardada en '#{ARCHIVO_FOTOS}'."
end

def generar_seo
  dominio   = "https://www.sufodap.com"
  paginas   = ["/", "/tienda.html", "/shop.html", "/proyectos.html", "/contact.html"]
  fecha_hoy = Time.now.strftime("%Y-%m-%d")

  xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
  paginas.each do |p|
    xml += "  <url><loc>#{dominio}#{p}</loc><lastmod>#{fecha_hoy}</lastmod></url>\n"
  end
  xml += "</urlset>\n"

  robots = "User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /scripts/\n\nSitemap: #{dominio}/sitemap.xml\n"

  File.write("sitemap.xml", xml, encoding: "UTF-8")
  File.write("robots.txt", robots, encoding: "UTF-8")
  puts "🗺️ Sitemap y robots.txt generados."
end

def publicar_produccion
  puts "\n📦 Estado actual de archivos:"
  system("git status -s")

  print "\n📝 Mensaje del commit (Enter para automático): "
  msg = gets.chomp.strip
  msg = "Actualizacion SUFODAP #{Time.now.strftime('%Y-%m-%d %H:%M')}" if msg.empty?

  puts "\n1/2 🐙 Respaldando código en GitHub..."
  system("git add .")
  # Si hay cambios nuevos los guarda y sube; si ya estaba al día, continúa igual a Firebase
  if system("git diff --cached --quiet")
    puts "ℹ️ No había cambios nuevos pendientes en Git."
  else
    system("git commit -m \"#{msg}\"") && system("git push origin main")
    puts "✅ Código respaldado en GitHub."
  end

  puts "\n2/2 🔥 Publicando web en vivo en Firebase Hosting..."
  if system("firebase deploy --only hosting")
    puts "\n🚀 ¡DESPLIEGUE COMPLETO! Tu web ya está actualizada en:"
    puts "   👉 https://sufodap-store.web.app"
  else
    puts "\n❌ Hubo un error al subir a Firebase. Verifica tu sesión con 'firebase login'."
  end
end

# ==============================================================================
# BUCLE DEL MENÚ PRINCIPAL
# ==============================================================================
loop do
  puts "\n=========================================="
  puts "       🛠️  GESTOR SUFODAP - RUBY"
  puts "=========================================="
  puts "1. Armar cotización Pro (WhatsApp + PDF + Historial)"
  puts "2. Ver historial de cotizaciones"
  puts "3. Actualizar precio en catálogo web"
  puts "4. Auditar HTML, enlaces y fotos pendientes"
  puts "5. Generar sitemap.xml y robots.txt"
  puts "6. Subir cambios a GitHub y Firebase (Deploy Total)"
  puts "7. Salir"
  print "Elige una opción (1-7): "

  case gets.chomp
  when "1" then armar_cotizacion_pro
  when "2" then ver_historial_cotizaciones
  when "3" then actualizar_precio
  when "4" then auditar_web_y_fotos
  when "5" then generar_seo
  when "6" then publicar_produccion
  when "7"
    puts "👋 ¡Nos vemos Santiago!"
    break
  else
    puts "❌ Opción no válida."
  end
end