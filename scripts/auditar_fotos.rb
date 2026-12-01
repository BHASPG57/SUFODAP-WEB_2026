# ==============================================================================
# Auditor de Imágenes del Catálogo SUFODAP (Lenguaje: Ruby)
# Lee js/catalogo-destacado.js y verifica qué fotos existen en tu repositorio
# ==============================================================================

ruta_catalogo = "js/catalogo-destacado.js"

# 1. Verificar que el archivo del catálogo exista
unless File.exist?(ruta_catalogo)
  puts "❌ No se encontró el archivo #{ruta_catalogo}. Ejecuta este script desde la raíz del proyecto."
  exit
end

contenido = File.read(ruta_catalogo, encoding: "UTF-8")

# 2. Extraer cada bloque de producto usando expresiones regulares (Regex)
# En Ruby, .scan busca todas las coincidencias y devuelve un arreglo (Array)
bloques = contenido.scan(/\{[^{}]*imagen:\s*"[^"]+"[^{}]*\}/m)

encontradas = []
faltantes = []

bloques.each do |bloque|
  # Extraemos nombre, categoría e imagen de cada bloque
  nombre    = bloque[/nombre:\s*"([^"]+)"/, 1] || "Sin nombre"
  categoria = bloque[/categoria:\s*"([^"]+)"/, 1] || "Sin categoría"
  imagen    = bloque[/imagen:\s*"([^"]+)"/, 1]

  # 3. File.exist? revisa en el disco duro si la imagen realmente está ahí
  if File.exist?(imagen)
    encontradas << { nombre: nombre, categoria: categoria, imagen: imagen }
  else
    faltantes << { nombre: nombre, categoria: categoria, imagen: imagen }
  end
end

# 4. Mostrar resultados en consola
puts "\n=========================================="
puts "   REPORTE DE IMÁGENES - TIENDA SUFODAP"
puts "=========================================="
puts "Total de productos analizados : #{bloques.size}"
puts "✅ Imágenes ya cargadas       : #{encontradas.size}"
puts "⚠️  Imágenes pendientes        : #{faltantes.size}"
puts "==========================================\n\n"

puts "✅ PRODUCTOS QUE YA TIENEN FOTO REAL:"
encontradas.each do |item|
  puts "   • [#{item[:categoria]}] #{item[:nombre]} -> #{item[:imagen]}"
end

# 5. Guardar la lista de faltantes en un archivo de texto ordenado por categoría
File.open("scripts/fotos_pendientes.txt", "w") do |archivo|
  archivo.puts "LISTA DE IMÁGENES PENDIENTES POR SUBIR (#{faltantes.size} en total)"
  archivo.puts "Guarda cada imagen con el nombre y carpeta exacta que aparece abajo:\n\n"

  # .group_by agrupa los elementos en un Hash (diccionario) por categoría
  faltantes.group_by { |item| item[:categoria] }.each do |categoria, lista|
    archivo.puts "=== #{categoria.upcase} (#{lista.size}) ==="
    lista.each do |item|
      archivo.puts "  [ ] #{item[:nombre]}"
      archivo.puts "      Ruta esperada: #{item[:imagen]}"
    end
    archivo.puts ""
  end
end

puts "\n📄 Se generó el archivo 'scripts/fotos_pendientes.txt' con las #{faltantes.size} rutas exactas que te faltan."