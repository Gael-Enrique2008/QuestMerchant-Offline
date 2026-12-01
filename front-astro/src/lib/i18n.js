import { useEffect, useState } from "react"

const words = {
      "Quest Merchant | Tienda de juegos de rol": "Quest Merchant | Role-playing game store",
      "Descubre manuales, dados, miniaturas y accesorios para tus aventuras de rol en Quest Merchant.": "Discover rulebooks, dice, miniatures and accessories for role-playing games.",
      "Instalar Quest Merchant": "Install Quest Merchant",
      "Algunas traducciones no están disponibles. Se muestra el texto original.": "Some product translations are unavailable. Original text is shown.",
      "Peluches": "Plush toys",
      "Página no encontrada": "Page not found",

      "Manuales": "Rulebooks", "Dados": "Dice", "Accesorios": "Accessories",
      "Miniaturas": "Miniatures", "Mapas": "Maps",
      "Manual del Jugador": "Player's Handbook",
      "Manual del Dungeon Master": "Dungeon Master's Guide",
      "Set de dados arcanos": "Arcane dice set",
      "Pantalla para Dungeon Master": "Dungeon Master screen",
      "Bolsa para dados": "Dice bag",
      "Miniatura de pícaro": "Rogue miniature",
      "Miniatura de dragón rojo": "Red dragon miniature",
      "Manual esencial con reglas para crear personajes y jugar aventuras de D&D.": "Essential rules for creating characters and playing D&D adventures.",
      "Guía para crear y dirigir campañas, encuentros y mundos de aventura.": "Guide to creating and running campaigns, encounters and adventure worlds.",
      "Set de dados poliédricos para partidas de juegos de rol.": "Polyhedral dice set for role-playing games.",
      "Pantalla para ocultar notas y organizar información durante la partida.": "Screen to hide notes and organize information during play.",
      "Bolsa para guardar y transportar dados y pequeños accesorios.": "Bag for storing and carrying dice and small accessories.",
      "Miniatura de aventurero pícaro para tus encuentros.": "Rogue adventurer miniature for your encounters.",
      "Miniatura de dragón rojo para encuentros y combates de campaña.": "Red dragon miniature for campaign encounters and combat.",
      "Estrella": "Star", "Hoja": "Leaf", "Rueda": "Wheel", "Fuego": "Fire",
      "Copo": "Snowflake", "Máscara": "Mask", "Rosa": "Rose"
    }

    
export const dictionary = Object.freeze({...words, ...{
  "PANEL ADMIN": "ADMIN PANEL",
  "Ver tienda": "View store",
  "Cerrar sesión": "Sign out",
  "Crear cuenta": "Create account",
  "Iniciar sesión": "Sign in",
  "Crea tu cuenta y comienza tu próxima aventura.": "Create your account and start your next adventure.",
  "Continúa tu aventura en Quest Merchant.": "Continue your adventure in Quest Merchant.",
  "Nombre": "Name",
  "Tu nombre": "Your name",
  "Correo": "Email",
  "Contraseña": "Password",
  "Ocultar contraseña": "Hide password",
  "Mostrar contraseña": "Show password",
  "Confirmar contraseña": "Confirm password",
  "Las contraseñas no coinciden": "Passwords do not match",
  "No se pudo inicializar Mercado Pago": "Could not initialize Mercado Pago",
  "No se pudo cargar Mercado Pago": "Could not load Mercado Pago",
  "No se pudo consultar el pedido": "Could not retrieve the order",
  "Revisa los datos de la tarjeta.": "Check your card details.",
  "Si el formulario no carga, comprueba": "If the form does not load, check",
  "tu conexión y la Public Key.": "your connection and public key.",
  "No se pudo confirmar el pago": "Could not confirm payment",
  "No pudimos confirmar el resultado del cobro.": "We could not confirm the payment outcome.",
  "No realices otro pago hasta revisar": "Do not make another payment until you review",
  "esta operación.": "this transaction.",
  "No se pudo iniciar el formulario.": "Could not initialize the form.",
  "Comprueba tu conexión y la Public Key.": "Check your connection and public key.",
  "No se pudo consultar el estado del pago": "Could not retrieve payment status",
  "Falta configurar": "Configuration required:",
  "en el frontend.": "in the frontend.",
  "Pago con tarjeta": "Card payment",
  "Tarjeta de crédito o débito": "Credit or debit card",
  "Completa el pago aquí. Mercado Pago protege los datos de tu tarjeta.": "Complete your payment here. Mercado Pago protects your card information.",
  "Consultando el estado del pago...": "Checking payment status...",
  "Cargando formulario seguro...": "Loading secure form...",
  "Verificando el pago...": "Verifying payment...",
  "Verificar estado del pago": "Check payment status",
  "Mercado Pago no devolvió un enlace válido": "Mercado Pago did not return a valid link",
  "No fue posible generar el link de pago": "Could not generate the payment link",
  "Pago mediante enlace": "Payment via link",
  "Paga de forma segura en Mercado Pago. Podrás elegir entre los medios de pago disponibles para tu compra.": "Pay securely with Mercado Pago. Choose from the available payment methods for your purchase.",
  "Generando enlace...": "Generating link...",
  "Ir a pagar con Mercado Pago": "Pay with Mercado Pago",
  "Se canceló la autorización. Verifica el estado antes de continuar.": "Authorization was canceled. Check the status before continuing.",
  "PayPal no completó la autorización. Verifica el estado del pedido.": "PayPal did not complete authorization. Check the order status.",
  "No se recibió la información del pedido": "Order information was not received",
  "No se pudo confirmar el cobro. Verifica su estado.": "Could not confirm payment. Check its status.",
  "No se pudo completar la autorización.": "Could not complete authorization.",
  "PayPal no devolvió una orden válida": "PayPal did not return a valid order",
  "No se pudo iniciar el pago con tarjeta.": "Could not start card payment.",
  "No se pudo consultar el pago.": "Could not retrieve payment status.",
  "Pago confirmado correctamente. ¡Gracias por tu compra!": "Payment confirmed. Thank you for your purchase!",
  "Pagar con tarjeta mediante PayPal": "Pay by card with PayPal",
  "Ingresa los datos aquí para completar tu compra.": "Enter your details here to complete your purchase.",
  "Nombre del titular": "Cardholder name",
  "Como aparece en la tarjeta": "As shown on the card",
  "Número de tarjeta": "Card number",
  "Vencimiento": "Expiration date",
  "MM/AA": "MM/YY",
  "Código de seguridad": "Security code",
  "No se pudieron cargar los campos:": "Could not load fields:",
  "Pagar con tarjeta": "Pay by card",
  "Los campos de tarjeta son proporcionados por PayPal.": "Card fields are provided by PayPal.",
  "Cargando formulario de PayPal...": "Loading PayPal form...",
  "El formulario de tarjeta no está disponible para esta operación.": "The card form is unavailable for this transaction.",
  "Falta configurar PUBLIC_PAYPAL_CLIENT_ID.": "PUBLIC_PAYPAL_CLIENT_ID is not configured.",
  "Categorías": "Categories",
  "ORGANIZACIÓN": "ORGANIZATION",
  "Editar categoría": "Edit category",
  "Nueva categoría": "New category",
  "Activa": "Active",
  "Cancelar": "Cancel",
  "Categoría": "Category",
  "Productos": "Products",
  "Estado": "Status",
  "Editar": "Edit",
  "Desactivar": "Deactivate",
  "¿Desactivar esta categoría?": "Deactivate this category?",
  "Sin fecha": "No date",
  "Sin proveedor": "No provider",
  "No se pudo cargar el Dashboard": "Could not load the dashboard",
  "Stock bajo": "Low stock",
  "RESUMEN": "OVERVIEW",
  "No se pudieron actualizar los datos:": "Could not refresh data:",
  "ACTIVIDAD": "ACTIVITY",
  "Últimos pedidos": "Latest orders",
  "Pedido": "Order",
  "Cliente": "Customer",
  "Fecha": "Date",
  "Total": "Total",
  "No hay pedidos registrados.": "No orders yet.",
  "TRANSACCIONES EN TIEMPO REAL": "REAL-TIME TRANSACTIONS",
  "Últimas fichas de pago": "Latest payments",
  "En vivo": "Live",
  "Proveedor": "Provider",
  "Referencia": "Reference",
  "Monto": "Amount",
  "No hay fichas de pago registradas.": "No payments yet.",
  "Integración de pagos": "Payment integration",
  "Facturación XML": "XML invoicing",
  "Pendiente": "Pending",
  "Asistente IA": "AI assistant",
  "App móvil": "Mobile app",
  "Facturación": "Invoicing",
  "SOAP / XML · SIGUIENTE ETAPA": "SOAP / XML · NEXT STAGE",
  "Facturas": "Invoices",
  "La sección ya identifica pedidos pagados y prepara el registro de factura. El timbrado SOAP y el XML real quedan listos para conectarse después.": "This section identifies paid orders and prepares invoice records. SOAP certification and XML integration are ready for a future connection.",
  "Pedidos listos para facturar": "Orders ready for invoicing",
  "Preparar factura": "Prepare invoice",
  "Folio": "Invoice number",
  "Pendiente SOAP": "SOAP pending",
  "No se pudo actualizar el stock": "Could not update stock",
  "Inventario": "Inventory",
  "EXISTENCIAS": "INVENTORY",
  "con stock bajo": "with low stock",
  "Producto": "Product",
  "Stock disponible": "Available stock",
  "Reponer hasta": "Restock to",
  "Acciones": "Actions",
  "Sin categoría": "Uncategorized",
  "No hay productos activos.": "No active products.",
  "Ingresa un stock válido": "Enter a valid stock quantity",
  "Pagos": "Payments",
  "TRANSACCIONES": "TRANSACTIONS",
  "Todavía no hay pagos registrados.": "No payments have been recorded yet.",
  "OPERACIÓN": "OPERATIONS",
  "Pedidos": "Orders",
  "Actualizar": "Refresh",
  "Sin pago": "No payment",
  "Falta configurar PUBLIC_GRAPHQL_URL": "PUBLIC_GRAPHQL_URL is not configured",
  "Debes iniciar sesión para subir imágenes.": "You must sign in to upload images.",
  "Tu sesión expiró. Inicia sesión nuevamente.": "Your session expired. Sign in again.",
  "No tienes permisos para subir imágenes.": "You do not have permission to upload images.",
  "La imagen supera el tamaño permitido.": "The image exceeds the allowed size.",
  "El backend no devolvió una URL HTTPS válida.": "The backend did not return a valid HTTPS URL.",
  "Verifica la integración de Cloudinary.": "Check the Cloudinary integration.",
  "Protocolo inválido": "Invalid protocol",
  "La URL de la imagen devuelta por el servidor es inválida.": "The image URL returned by the server is invalid.",
  "Selecciona una categoría principal.": "Select a primary category.",
  "Selecciona al menos una categoría.": "Select at least one category.",
  "La categoría principal debe estar seleccionada.": "The primary category must be selected.",
  "Ingresa un precio válido.": "Enter a valid price.",
  "El stock debe ser un número entero positivo o cero.": "Stock must be a nonnegative integer.",
  "Ocurrió un error al guardar el producto.": "An error occurred while saving the product.",
  "No se pudo desactivar el producto.": "Could not deactivate the product.",
  "CATÁLOGO": "CATALOG",
  "Editar producto": "Edit product",
  "Nuevo producto": "New product",
  "Descripción": "Description",
  "Precio": "Price",
  "Seleccionar imagen": "Select image",
  "Imagen seleccionada:": "Selected image:",
  "Imagen actual:": "Current image:",
  "Imagen actual del producto": "Current product image",
  "Categoría principal": "Primary category",
  "Selecciona": "Select",
  "(inactiva)": "(inactive)",
  "Categorías del producto": "Product categories",
  "Selecciona las categorías a las que pertenece el producto. La categoría principal permanecerá marcada automáticamente.": "Select the categories this product belongs to. The primary category will remain selected automatically.",
  "(principal)": "(primary)",
  "Activo": "Active",
  "Guardar cambios": "Save changes",
  "Crear producto": "Create product",
  "Catálogo completo": "Full catalog",
  "de": "of",
  "productos": "products",
  "Buscar producto": "Search products",
  "Nombre, descripción o ID": "Name, description or ID",
  "Todas las categorías": "All categories",
  "Todos": "All",
  "Activos": "Active",
  "Inactivos": "Inactive",
  "Todo el inventario": "All inventory",
  "Con existencias": "In stock",
  "Stock bajo (1 a 5)": "Low stock (1 to 5)",
  "Agotados": "Out of stock",
  "Limpiar filtros": "Clear filters",
  "No se encontraron productos con esos filtros.": "No products match those filters.",
  "¿Desactivar este producto?": "Deactivate this product?",
  "La imagen no puede superar los 5 MB.": "The image cannot exceed 5 MB.",
  "Solo se permiten imágenes JPG, PNG o WebP.": "Only JPG, PNG or WebP images are allowed.",
  "No se pudo actualizar el usuario.": "Could not update the user.",
  "Usuarios": "Users",
  "ACCESO": "ACCESS",
  "Buscar y filtrar usuarios": "Search and filter users",
  "Buscar usuario": "Search users",
  "Nombre, correo o ID": "Name, email or ID",
  "Rol": "Role",
  "Todos los roles": "All roles",
  "Clientes": "Customers",
  "Administradores": "Administrators",
  "Todos los estados": "All statuses",
  "usuario encontrado": "user found",
  "usuarios encontrados": "users found",
  "· Actualizando...": "· Updating...",
  "Usuario": "User",
  "No se encontraron usuarios con esos filtros.": "No users match those filters.",
  "CLIENTE": "CUSTOMER",
  "ADMIN": "ADMIN",
  "TU COMPRA": "YOUR PURCHASE",
  "Carrito": "Cart",
  "Inicia sesión para consultar tu carrito.": "Sign in to view your cart.",
  "Tu carrito está vacío. El dragón no se va a derrotar solo :p": "Your cart is empty. The dragon won't defeat itself :p",
  "Seleccionar todos": "Select all",
  "productos seleccionados": "selected products",
  "Guardado para después": "Saved for later",
  "Quitar": "Remove",
  "RESUMEN DE COMPRA": "ORDER SUMMARY",
  "Productos seleccionados": "Selected products",
  "Total a pagar": "Total due",
  "Comprar seleccionados": "Buy selected items",
  "Los productos sin marcar permanecerán guardados en tu carrito.": "Unselected products will remain in your cart.",
  "No se pudo registrar el pedido": "Could not create the order",
  "FINALIZAR": "CHECKOUT",
  "PAGO CONFIRMADO": "PAYMENT CONFIRMED",
  "PEDIDO CREADO": "ORDER CREATED",
  "Tu pago con Mercado Pago fue confirmado correctamente. ¡Gracias por tu compra!": "Your Mercado Pago payment was confirmed. Thank you for your purchase!",
  "¿Cómo deseas pagar?": "How would you like to pay?",
  "Pago dentro de Quest Merchant": "Pay within Quest Merchant",
  "Link de Mercado Pago": "Mercado Pago link",
  "Más opciones de pago disponibles": "More payment options available",
  "Tu pago con PayPal fue confirmado correctamente. ¡Gracias por tu compra!": "Your PayPal payment was confirmed. Thank you for your purchase!",
  "Tu pedido está registrado y pendiente de pago. Continúa con PayPal para completar la compra.": "Your order was created and is awaiting payment. Continue with PayPal to complete your purchase.",
  "Método de pago no disponible.": "Payment method unavailable.",
  "Puedes consultar el estado de tu compra en Mis pedidos.": "You can check your purchase status in My orders.",
  "Ver mis pedidos": "View my orders",
  "No hay productos seleccionados para comprar.": "No products selected for purchase.",
  "Volver al carrito": "Back to cart",
  "Datos de entrega": "Shipping details",
  "Nombre del receptor": "Recipient name",
  "Calle": "Street",
  "Número exterior": "Street number",
  "Número interior": "Unit number",
  "Colonia": "Neighborhood",
  "Ciudad": "City",
  "Código postal": "Postal code",
  "Referencias": "Delivery references",
  "Notas": "Notes",
  "Método de pago": "Payment method",
  "Pago seguro con PayPal": "Secure payment with PayPal",
  "Crear pedido": "Place order",
  "No se pudo quitar el producto.": "Could not remove the product.",
  "TU COLECCIÓN": "YOUR COLLECTION",
  "Me gusta": "Favorites",
  "Aquí encontrarás tus productos favoritos.": "Find your favorite products here.",
  "Explorar catálogo": "Browse catalog",
  "Todavía no tienes productos favoritos. Explora el catálogo y pulsa el corazón ♡.": "You have no favorites yet. Browse the catalog and tap the heart ♡.",
  "¿Olvidaste tu contraseña?": "Forgot your password?",
  "¿Aún no tienes cuenta?": "Don't have an account yet?",
  "Pago confirmado correctamente.": "Payment confirmed.",
  "Regresaste de Mercado Pago.": "You returned from Mercado Pago.",
  "El pedido seguirá pendiente hasta": "The order will remain pending until",
  "que se confirme la acreditación.": "payment is confirmed.",
  "El pago aún no pudo confirmarse.": "Payment could not be confirmed yet.",
  "Escribe un número de operación válido.": "Enter a valid transaction number.",
  "No se pudo verificar el pago.": "Could not verify payment.",
  "El pago con PayPal fue confirmado correctamente.": "Your PayPal payment was confirmed.",
  "PayPal todavía no confirma el cobro. El pedido sigue pendiente.": "PayPal has not confirmed the payment yet. The order is still pending.",
  "No se pudo consultar el pago con PayPal.": "Could not retrieve PayPal payment status.",
  "Mis pedidos": "My orders",
  "Todavía no tienes pedidos.": "You have no orders yet.",
  "¿Ya realizaste el pago?": "Have you already paid?",
  "Ingresa el número de operación que aparece en tu comprobante de Mercado Pago.": "Enter the transaction number shown on your Mercado Pago receipt.",
  "Número de operación": "Transaction number",
  "Número del comprobante": "Receipt number",
  "Verificar pago": "Verify payment",
  "Pago con PayPal": "PayPal payment",
  "Este pedido todavía está pendiente. Si ya autorizaste el pago, verifica su estado antes de intentar pagar nuevamente.": "This order is still pending. If you already authorized payment, check its status before paying again.",
  "Verificando con PayPal...": "Checking with PayPal...",
  "Verificar pago con PayPal": "Verify PayPal payment",
  "Ocultar PayPal": "Hide PayPal",
  "Continuar con PayPal": "Continue with PayPal",
  "Cargando PayPal...": "Loading PayPal...",
  "No se pudo restablecer la contraseña": "Could not reset password",
  "No se pudo completar la solicitud": "Could not complete the request",
  "Nueva contraseña": "New password",
  "Recuperar contraseña": "Recover password",
  "Escribe tu nueva contraseña para volver a entrar a tu cuenta.": "Enter your new password to access your account again.",
  "Te enviaremos un enlace para restablecer tu contraseña.": "We will send you a password reset link.",
  "Tu contraseña se cambió correctamente. Ya puedes iniciar sesión.": "Your password was changed successfully. You can now sign in.",
  "Si existe una cuenta activa con ese correo, recibirás un enlace válido por 30 minutos. Revisa también la carpeta de spam.": "If an active account exists for that email, you will receive a link valid for 30 minutes. Check your spam folder too.",
  "Ir a iniciar sesión": "Go to sign in",
  "El enlace no contiene un token válido.": "The link does not contain a valid token.",
  "Mostrar contraseñas": "Show passwords",
  "Correo electrónico": "Email address",
  "Guardar nueva contraseña": "Save new password",
  "Enviar enlace de recuperación": "Send recovery link",
  "Volver a iniciar sesión": "Back to sign in",
  "¿Ya tienes cuenta?": "Already have an account?",
  "Debes iniciar sesión para crear un pedido": "You must sign in to place an order",
  "Selecciona al menos un producto en tu carrito": "Select at least one product in your cart",
  "Ingresa un nombre válido": "Enter a valid name",
  "Ingresa una calle válida": "Enter a valid street",
  "Ingresa un número exterior": "Enter a street number",
  "Ingresa una colonia válida": "Enter a valid neighborhood",
  "Ingresa una ciudad válida": "Enter a valid city",
  "Ingresa un estado válido": "Enter a valid state",
  "El código postal debe contener exactamente 5 números": "The postal code must contain exactly 5 digits",
  "Ingresa el nombre del titular": "Enter the cardholder name",
  "La contraseña debe tener entre 8 y 128 caracteres": "Password must be between 8 and 128 characters",
  "Este enlace de recuperación no es válido": "This recovery link is invalid",
  "PENDIENTE": "PENDING",
  "PAGADO": "PAID",
  "ENVIADO": "SHIPPED",
  "ENTREGADO": "DELIVERED",
  "CANCELADO": "CANCELED",
  "APROBADO": "APPROVED",
  "RECHAZADO": "REJECTED",
  "ACTIVO": "ACTIVE",
  "INACTIVO": "INACTIVE",
  "Cargando...": "Loading...",
  "Preparando el pago...": "Preparing payment...",
  "Autorizando la tarjeta...": "Authorizing card...",
  "Confirmando el cobro con PayPal...": "Confirming PayPal payment...",
  "Consultando el estado...": "Checking status...",
  "No se recibió el identificador de la orden. Verifica el pago.": "Order ID was not received. Verify payment.",
  "El pedido sigue pendiente. Consulta Mis pedidos antes de intentar otro cobro.": "The order remains pending. Check My orders before attempting another payment.",
  "PayPal todavía no confirma el cobro. Consulta el estado antes de volver a pagar.": "PayPal has not confirmed payment. Check the status before paying again.",
  "Sin conexión. Los precios y existencias guardados pueden haber cambiado.": "Offline. Saved prices and stock may have changed.",
  "Mostrando datos guardados. Los precios y existencias pueden haber cambiado.": "Showing saved data. Prices and stock may have changed.",
  "Buscar productos...": "Search products...",
  "Buscar productos": "Search products",
  "Idioma": "Language",
  "Menú de cuenta": "Account menu",
  "Avatar del usuario": "User avatar",
  "Mi cuenta": "My account",
  "♥ Mis favoritos": "♥ My favorites",
  "Cambiar avatar": "Change avatar",
  "Panel administrador": "Admin panel",
  "Quest Merchant · Tu próxima aventura comienza aquí": "Quest Merchant · Your next adventure starts here",
  "Seleccionar avatar": "Select avatar",
  "PERSONAJE": "CHARACTER",
  "Elige tu clase": "Choose your class",
  "Ver detalles de": "View details of",
  "de favoritos": "from favorites",
  "Agregar": "Add",
  "a favoritos": "to favorites",
  "Quitar de Me gusta": "Remove from favorites",
  "Agregar a Me gusta": "Add to favorites",
  "Producto de Quest Merchant": "Quest Merchant product",
  "No se pudo cargar": "Could not load",
  "Reintentar": "Retry",
  "Este producto no está disponible.": "This product is unavailable.",
  "No se pudo confirmar el estado del favorito.": "Could not confirm favorite status.",
  "No se pudo actualizar el producto favorito.": "Could not update favorite.",
  "Equipa la próxima aventura.": "Gear up for your next adventure.",
  "Manuales, dados, accesorios y miniaturas para jugadores y Dungeon Masters.": "Rulebooks, dice, accessories and miniatures for players and Dungeon Masters.",
  "Todos los productos": "All products",
  "resultados": "results",
  "Categorías de productos": "Product categories",
  "No encontramos productos": "No products found",
  "Intenta cambiar la búsqueda o seleccionar otra categoría.": "Try changing your search or selecting another category.",
  "Agregado al carrito": "Added to cart",
  "Producto no disponible": "Product unavailable",
  "Este producto fue retirado del catálogo o ya no está disponible.": "This product was removed from the catalog or is no longer available.",
  "Volver al catálogo": "Back to catalog",
  "disponibles": "available",
  "Agotado": "Sold out",
  "Disminuir cantidad": "Decrease quantity",
  "Aumentar cantidad": "Increase quantity",
  "Agregar al carrito": "Add to cart",
  "Sin existencias": "Out of stock",
  "Volver": "Back",
  "Registro": "Sign up",
  "pedidos": "orders",
  "facturas": "invoices",
  "pagos": "payments",
  "inventario": "inventory",
  "usuarios": "users",
  "Pendientes": "Pending",
  "Pagados": "Paid",
  "Ventas": "Sales",
  "Acceso administrativo denegado": "Administrative access denied",
  "Acceso correcto": "Access granted",
  "Cloudinary no devolvió una URL válida": "Cloudinary did not return a valid URL",
  "Correo o contraseña incorrectos": "Incorrect email or password",
  "Cuenta creada correctamente": "Account created successfully",
  "Cuenta sin permisos administrativos": "Account lacks administrative permissions",
  "Debes iniciar sesión": "You must sign in",
  "Debes proporcionar un estado de pago": "You must provide a payment status",
  "El ID consultado no coincide con la operación": "The requested ID does not match the transaction",
  "El almacenamiento de imágenes no está configurado": "Image storage is not configured",
  "El carrito está vacío": "The cart is empty",
  "El enlace es inválido o ha expirado": "The link is invalid or has expired",
  "El enlace es inválido, expiró o ya fue utilizado": "The link is invalid, expired, or has already been used",
  "El estado actual del pedido requiere revisión": "The current order status requires review",
  "El importe de la operación no es válido": "The transaction amount is invalid",
  "El importe del pago no coincide con el pedido": "The payment amount does not match the order",
  "El importe del pago no es válido": "The payment amount is invalid",
  "El importe pagado no coincide con el pedido": "The amount paid does not match the order",
  "El número de operación no es válido": "The transaction number is invalid",
  "El pago no corresponde al vendedor configurado": "The payment does not match the configured seller",
  "El pedido contiene un precio o cantidad inválidos": "The order contains an invalid price or quantity",
  "El pedido debe estar pagado antes de preparar la factura": "The order must be paid before preparing the invoice",
  "El pedido está cancelado. El pago requiere revisión": "The order is canceled. The payment requires review",
  "El pedido está cancelado; requiere revisión": "The order is canceled; review required",
  "El pedido no está disponible para pagar": "The order is unavailable for payment",
  "El pedido no permite recibir este pago": "The order cannot accept this payment",
  "El pedido no tiene productos": "The order has no products",
  "El pedido no tiene un pago de Mercado Pago": "The order has no Mercado Pago payment",
  "El producto no está disponible": "The product is unavailable",
  "El servicio de recuperación no está configurado": "The password recovery service is not configured",
  "El stock no puede ser negativo": "Stock cannot be negative",
  "El token de tarjeta no es válido. Genera uno nuevo e inténtalo otra vez.": "The card token is invalid. Generate a new one and try again.",
  "El usuario está desactivado": "The user is inactive",
  "El vendedor de PayPal no coincide": "The PayPal merchant does not match",
  "Este pago ya fue aprobado": "This payment has already been approved",
  "Este pedido no tiene Mercado Pago como proveedor": "This order does not use Mercado Pago",
  "Este pedido no utiliza PayPal": "This order does not use PayPal",
  "Este pedido todavía no tiene una orden PayPal": "This order does not have a PayPal order yet",
  "Este pedido ya tiene otra operación asociada": "This order already has another transaction associated with it",
  "Este pedido ya tiene un pago aprobado": "This order already has an approved payment",
  "Este token ya fue utilizado. Recarga el formulario para generar otro.": "This token has already been used. Reload the form to generate another.",
  "Faltan datos del pago": "Payment details are missing",
  "Faltan las credenciales de PayPal": "PayPal credentials are missing",
  "Formato de imagen inválido": "Invalid image format",
  "Introduce un correo electrónico válido": "Enter a valid email address",
  "La cantidad debe ser mayor a cero": "Quantity must be greater than zero",
  "La categoría principal debe estar entre las seleccionadas": "The primary category must be among the selected categories",
  "La imagen supera los 5 MB": "The image exceeds 5 MB",
  "La moneda del pago no es MXN": "The payment currency is not MXN",
  "La operación no corresponde a este pedido": "The transaction does not match this order",
  "La operación no tiene una referencia de pedido válida": "The transaction has no valid order reference",
  "La operación recibida no coincide": "The received transaction does not match",
  "La operación tiene un reembolso": "The transaction has a refund",
  "La orden PayPal no coincide con el pedido": "The PayPal order does not match the order",
  "La orden PayPal no corresponde a este pedido": "The PayPal order does not match this order",
  "La orden PayPal no es válida": "The PayPal order is invalid",
  "La orden requiere sincronización antes de pagar": "The order must be synchronized before payment",
  "La subida debe contener una sola imagen válida": "The upload must contain one valid image",
  "Las categorías seleccionadas no son válidas": "The selected categories are invalid",
  "Los datos del formulario de pago no son válidos": "The payment form data is invalid",
  "Los importes no coinciden": "The amounts do not match",
  "Los pagos electrónicos deben confirmarse mediante la API de su proveedor": "Electronic payments must be confirmed through the provider API",
  "Mercado Pago no devolvió el enlace de pago": "Mercado Pago did not return a payment link",
  "Mercado Pago no devolvió un ID de pago válido": "Mercado Pago did not return a valid payment ID",
  "No existe el registro local del pago": "The local payment record does not exist",
  "No puedes avanzar un pedido pendiente sin confirmar su pago mediante el proveedor": "You cannot advance a pending order without confirming payment through the provider",
  "No se pudo autenticar con PayPal": "Could not authenticate with PayPal",
  "No se pudo confirmar la operación. Consulta el estado antes de volver a pagar.": "Could not confirm the transaction. Check its status before paying again.",
  "No se pudo guardar la imagen en Cloudinary": "Could not save the image to Cloudinary",
  "No se pudo procesar la imagen": "Could not process the image",
  "No tienes permisos para realizar esta acción": "You do not have permission to perform this action",
  "Pago no encontrado": "Payment not found",
  "PayPal no devolvió un identificador": "PayPal did not return an ID",
  "Pedido de Mercado Pago no encontrado": "Mercado Pago order not found",
  "Pedido no encontrado": "Order not found",
  "Pedido pendiente no encontrado": "Pending order not found",
  "Se creó una operación, pero no se pudo registrarla. Requiere revisión.": "A transaction was created but could not be recorded. Review required.",
  "Se requiere ser administrador": "Administrator access required",
  "Selecciona entre 1 y 50 categorías": "Select between 1 and 50 categories",
  "Selecciona una categoría principal válida": "Select a valid primary category",
  "Selecciona una imagen": "Select an image",
  "Selecciona una imagen JPG, PNG o WebP": "Select a JPG, PNG or WebP image",
  "Sesion vencida o invalida": "Session expired or invalid",
  "Sesión inválida o vencida": "Invalid or expired session",
  "Solo puedes pagar pedidos pendientes": "Only pending orders can be paid",
  "Un pedido cancelado no puede reactivarse": "A canceled order cannot be reactivated",
  "Una o más categorías no existen": "One or more categories do not exist",
  "Ya existe una cuenta con ese correo": "An account with that email already exists",
  "Cargando dashboard": "Loading dashboard",
  "Cargando información de la tabla": "Loading table information",
  "Cargando detalles del producto": "Loading product details",
  "Cargando formulario": "Loading form",
  "Cargando pedidos": "Loading orders",
  "Cargando productos": "Loading products",
  "Esta consulta no está guardada. Conéctate a Internet y vuelve a intentarlo.": "This query has not been saved. Connect to the internet and try again.",
  "Pago verificado. Estado del pedido:": "Payment verified. Order status:",
  "Incluir": "Include",
  "en la compra": "in the purchase",
  "Nuevo stock de": "New stock for",
  "Rol de": "Role of",
  "Stock de": "Stock for",
  "actualizado a": "updated to",
  "unidades": "units",
  "Error al subir imagen": "Error uploading image",
  "Revisa los datos de la tarjeta. Si el formulario no carga, comprueba tu conexión y la Public Key.": "Check your card details. If the form does not load, check your connection and public key.",
  "No pudimos confirmar el resultado del cobro. No realices otro pago hasta revisar esta operación.": "We could not confirm the payment outcome. Do not make another payment until you review this transaction.",
  "No se pudo iniciar el formulario. Comprueba tu conexión y la Public Key.": "Could not initialize the form. Check your connection and public key.",
  "Regresaste de Mercado Pago. El pedido seguirá pendiente hasta que se confirme la acreditación.": "You returned from Mercado Pago. The order will remain pending until payment is confirmed.",
  "El backend no devolvió una URL HTTPS válida. Verifica la integración de Cloudinary.": "The backend did not return a valid HTTPS URL. Check the Cloudinary integration.",
  "Nueva contraseña | Quest Merchant": "New password | Quest Merchant",
  "Me gusta | Quest Merchant": "Favorites | Quest Merchant",
  "Recuperar contraseña | Quest Merchant": "Recover password | Quest Merchant",
  "Guardando...": "Saving...",
  "Guardar": "Save",
  "Invitado": "Guest",
  "Registrando...": "Creating order...",
  "Procesando...": "Processing...",
  "EN PREPARACION": "IN PREPARATION",
  "EN_PREPARACION": "IN PREPARATION",
  "MERCADO PAGO": "MERCADO PAGO",
  "FACTURADO": "INVOICED",
  "PENDIENTE DE PAGO": "AWAITING PAYMENT",
  "PAGADA": "PAID",
  "APROBADA": "APPROVED",
  "RECHAZADA": "REJECTED",
  "EN PROCESO": "IN PROGRESS",
  "Pendiente de pago": "Awaiting payment",
  "Total:": "Total:",
  "Confirmar": "Confirm",
  "Rechazado": "Rejected",
  "Aprobado": "Approved"
}})
export const isEnglish = () => typeof window !== "undefined" && /^\/en(?:\/|$)/.test(window.location.pathname)
export function localizedPath(path, locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path
  const base = path.replace(/^\/en(?=\/|$)/, "") || "/"
  return (locale === "en" ? "/en" : "") + base
}
export function changeLanguage(locale) {
  location.href = localizedPath(location.pathname, locale) + location.search + location.hash
}
export const translateFor = (value, locale) => typeof value === "string" && locale === "en" ? (Object.hasOwn(dictionary,value) ? dictionary[value] : Object.hasOwn(dictionary,value.trim().replace(/\s+/g," ")) ? value.replace(value.trim(),dictionary[value.trim().replace(/\s+/g," ")]) : value) : value
export const translate = value => translateFor(value,isEnglish() ? "en" : "es")
export const t = (es,en) => isEnglish() ? (dictionary[es] ?? en) : es




const memory = new Map()

function inDictionary(value) {
  return typeof value === "string" && (Object.hasOwn(dictionary, value) || Object.hasOwn(dictionary, value.trim().replace(/\s+/g, " ")))
}
let database

function openDatabase() {
  if (!database) database = new Promise((resolve, reject) => {
    const request = indexedDB.open("quest-translations-en-v1", 1)
    request.onupgradeneeded = () => request.result.createObjectStore("texts")
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error("Translation database blocked"))
  }).catch(() => null)
  return database
}

async function readSaved(texts) {
  const db = await openDatabase()
  if (!db) return
  await Promise.all(texts.map(text => new Promise(resolve => {
    const request = db.transaction("texts", "readonly").objectStore("texts").get(text)
    request.onsuccess = () => {
      if (typeof request.result === "string") memory.set(text, request.result)
      resolve()
    }
    request.onerror = () => resolve()
  })))
}

async function saveTranslations(pairs) {
  for (const [source, translation] of pairs) memory.set(source, translation)
  const db = await openDatabase()
  if (!db) return
  await new Promise(resolve => {
    const transaction = db.transaction("texts", "readwrite")
    transaction.oncomplete = transaction.onerror = transaction.onabort = () => resolve()
    for (const [source, translation] of pairs) {
      transaction.objectStore("texts").put(translation, source)
    }
  })
}

function collect(data) {
  const texts = new Set()
  function add(value) {
    if (typeof value === "string" && value.trim() && value.length <= 2000 &&
        !inDictionary(value)) texts.add(value)
  }
  function product(item) {
    if (!item) return
    add(item.nombre)
    add(item.descripcion)
    add(item.categoria?.nombre)
    for (const category of item.categorias || []) add(category.nombre)
  }
  for (const item of data?.productos || []) product(item)
  product(data?.producto)
  for (const category of data?.categorias || []) add(category.nombre)
  return [...texts].sort()
}

function batches(texts) {
  const groups = []
  let group = []
  let size = 0
  for (const text of texts) {
    if (group.length >= 40 || size + text.length > 8000) {
      groups.push(group)
      group = []
      size = 0
    }
    group.push(text)
    size += text.length
  }
  if (group.length) groups.push(group)
  return groups
}

export function useCatalogTranslations(data, prefetch = false) {
  const english = isEnglish()
  const signature = JSON.stringify(english || prefetch ? collect(data) : [])
  const [, render] = useState(0)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const texts = JSON.parse(signature)
    let active = true
    async function load() {
      if (!texts.length) {
        setUnavailable(false)
        return
      }
      try {
        await readSaved(texts.filter(text => !memory.has(text)))
        if (!active) return
        render(value => value + 1)
        const missing = texts.filter(text => !memory.has(text))
        if (!missing.length) {
          setUnavailable(false)
          return
        }
        if (!navigator.onLine) {
          setUnavailable(true)
          return
        }

        const graphqlUrl = import.meta.env.PUBLIC_GRAPHQL_URL?.trim() ||
          (import.meta.env.DEV ? "http://localhost:4000/" : "/")
        const endpoint = new URL("/api/translations", new URL(graphqlUrl, location.origin))
        for (const group of batches(missing)) {
          if (!active) return
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: group }),
            signal: AbortSignal.timeout(20000)
          })
          if (!response.ok) throw new Error("Translation unavailable")
          const { translations } = await response.json()
          if (!Array.isArray(translations) || translations.length !== group.length ||
              translations.some(value => value !== null && (typeof value !== "string" || !value.trim()))) {
            throw new Error("Invalid translation response")
          }
          await saveTranslations(group.map((text, index) => [text, translations[index]]).filter(([, value]) => typeof value === "string"))
          if (active) render(value => value + 1)
        }
        if (active) setUnavailable(texts.some(text => !memory.has(text)))
      } catch {
        if (active) setUnavailable(true)
      }
    }
    load()
    window.addEventListener("online", load)
    return () => {
      active = false
      window.removeEventListener("online", load)
    }
  }, [signature])

  return {
    translate: value => english ? (inDictionary(value) ? translateFor(value, "en") : (memory.get(value) ?? value)) : value,
    unavailable: english && unavailable
  }
}
