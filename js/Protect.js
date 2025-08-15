// PROTECT.JS - Sistema de Protección con Contador de Clics Derechos
console.log("🛡️ Protect.js con contador de clics derechos cargado");

// CONFIGURACIÓN DEL CONTADOR DE CLICS DERECHOS
let rightClickCount = 0;
let maxRightClicks = 20; // Bloqueo al intento 20
let warningAt = 15; // Primera advertencia al intento 15
let rightClickTimer = null;
let resetTime = 30000; // 30 segundos para resetear contador

// Crear el overlay de advertencia
function createWarningOverlay() {
    let overlay = document.getElementById('protection-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'protection-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 999999;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            backdrop-filter: blur(10px);
        `;
        document.body.appendChild(overlay);
    }
    return overlay;
}

// Mostrar advertencia específica para clics derechos
function showRightClickWarning(level) {
    const overlay = createWarningOverlay();
    
    let warningData = {};
    
    switch(level) {
        case 1: // Primera advertencia (3-5 clics)
            warningData = {
                icon: '⚠️',
                title: 'ADVERTENCIA',
                message: 'Clic derecho deshabilitado en este sitio',
                color: '#ffc107',
                showCounter: false
            };
            break;
            
        case 2: // Segunda advertencia (6-9 clics)
            warningData = {
                icon: '🚨',
                title: 'ACTIVIDAD SOSPECHOSA',
                message: 'Se han detectado múltiples intentos de clic derecho',
                color: '#ff6b35',
                showCounter: true
            };
            break;
            
        case 3: // Tercera advertencia (10-14 clics)
            warningData = {
                icon: '🔥',
                title: 'COMPORTAMIENTO ANÓMALO',
                message: 'Demasiados intentos de acceso no autorizado',
                color: '#e74c3c',
                showCounter: true
            };
            break;
            
        case 4: // Bloqueo temporal (15+ clics)
            warningData = {
                icon: '🔒',
                title: 'ACCESO BLOQUEADO',
                message: 'Sitio temporalmente bloqueado por actividad sospechosa',
                color: '#c0392b',
                showCounter: true,
                isBlocked: true
            };
            break;
            
        default:
            warningData = {
                icon: '🛡️',
                title: 'CONTENIDO PROTEGIDO',
                message: 'Clic derecho no permitido',
                color: '#3498db',
                showCounter: false
            };
    }
    
    overlay.innerHTML = `
        <div style="
            background: linear-gradient(135deg, rgba(0,0,0,0.95), rgba(30,30,30,0.95));
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 0 40px ${warningData.color}, inset 0 1px 0 rgba(255,255,255,0.1);
            max-width: 500px;
            animation: ${warningData.isBlocked ? 'pulseRed' : 'slideIn'} 0.6s ease-out;
            border: 2px solid ${warningData.color};
            position: relative;
            overflow: hidden;
        ">
            <div style="
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 4px;
                background: linear-gradient(90deg, ${warningData.color}, rgba(255,255,255,0.3), ${warningData.color});
                animation: shimmer 2s infinite;
            "></div>
            
            <div style="font-size: 4em; margin: 0 0 20px 0; text-shadow: 0 0 20px ${warningData.color};">
                ${warningData.icon}
            </div>
            
            <h3 style="
                margin: 0 0 15px 0; 
                font-size: 1.8em; 
                color: ${warningData.color};
                text-shadow: 0 2px 4px rgba(0,0,0,0.5);
                font-weight: 700;
            ">
                ${warningData.title}
            </h3>
            
            <p style="
                margin: 0 0 20px 0; 
                font-size: 1.1em;
                line-height: 1.4;
                opacity: 0.9;
            ">
                ${warningData.message}
            </p>
            
            ${warningData.showCounter ? `
                <div style="
                    background: rgba(${warningData.color === '#c0392b' ? '192,57,43' : '255,107,53'}, 0.2);
                    padding: 15px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border-left: 4px solid ${warningData.color};
                ">
                    <p style="
                        color: #ffeb3b; 
                        font-size: 1.1em; 
                        margin: 0;
                        font-weight: 600;
                    ">
                        🖱️ Intentos de clic derecho: <span style="color: ${warningData.color}; font-size: 1.2em;">${rightClickCount}/${maxRightClicks}</span>
                    </p>
                    ${rightClickCount >= 18 ? `
                        <p style="color: #ff4444; font-size: 0.9em; margin: 10px 0 0 0;">
                            🚨 ¡Solo quedan ${maxRightClicks - rightClickCount} intentos antes del bloqueo!
                        </p>
                    ` : rightClickCount >= 16 ? `
                        <p style="color: #ff6666; font-size: 0.9em; margin: 10px 0 0 0;">
                            ⚠️ Próximos intentos resultarán en bloqueo temporal
                        </p>
                    ` : ''}
                </div>
            ` : ''}
            
            ${!warningData.isBlocked ? `
                <button onclick="closeWarning()" style="
                    background: linear-gradient(45deg, ${warningData.color}, rgba(255,255,255,0.1));
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    font-size: 1em;
                    border-radius: 30px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 25px rgba(0,0,0,0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 6px 20px rgba(0,0,0,0.3)'">
                    ENTENDIDO
                </button>
            ` : ''}
        </div>
        
        <style>
            @keyframes slideIn {
                0% { transform: translateY(-50px) scale(0.8); opacity: 0; }
                100% { transform: translateY(0) scale(1); opacity: 1; }
            }
            @keyframes pulseRed {
                0%, 100% { transform: scale(1); box-shadow: 0 0 40px #c0392b; }
                50% { transform: scale(1.02); box-shadow: 0 0 60px #c0392b; }
            }
            @keyframes shimmer {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
        </style>
    `;
    
    overlay.style.display = 'flex';
    
    // Auto-cerrar según el nivel de advertencia
    if (!warningData.isBlocked) {
        const closeTime = level >= 3 ? 6000 : level >= 2 ? 4000 : 3000;
        setTimeout(() => {
            if (overlay.style.display === 'flex') {
                overlay.style.display = 'none';
            }
        }, closeTime);
    } else {
        // Si está bloqueado, mostrar countdown y bloquear temporalmente
        blockSiteTemporarily();
    }
}

// Incrementar contador de clics derechos específicamente
function incrementRightClickCount() {
    rightClickCount++;
    
    console.log(`🖱️ Clic derecho silencioso #${rightClickCount}/${maxRightClicks}`);
    
    // Resetear timer cada vez que hace clic derecho
    clearTimeout(rightClickTimer);
    
    // Resetear contador después del tiempo especificado
    rightClickTimer = setTimeout(() => {
        console.log(`🔄 Contador reseteado (era ${rightClickCount})`);
        rightClickCount = 0;
    }, resetTime);
    
    // Mostrar primera advertencia al intento 15, bloqueo al 20
    if (rightClickCount === warningAt) {
        showRightClickWarning(2); // Primera y única advertencia
    } else if (rightClickCount >= maxRightClicks) {
        showRightClickWarning(4); // Bloqueo total
    }
    // Intentos 1-14: silencioso total 🤫
}

// Bloquear sitio temporalmente con countdown
function blockSiteTemporarily() {
    const overlay = createWarningOverlay();
    
    overlay.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #8b0000, #2d0000);
            padding: 50px;
            border-radius: 20px;
            box-shadow: 0 0 50px #ff0000, inset 0 1px 0 rgba(255,255,255,0.1);
            max-width: 600px;
            border: 3px solid #ff0000;
            text-align: center;
            animation: lockPulse 2s infinite;
        ">
            <div style="font-size: 5em; margin: 0 0 20px 0; animation: rotate 4s linear infinite;">🔒</div>
            <h3 style="margin: 0 0 15px 0; font-size: 2em; color: #ff6b6b;">SITIO BLOQUEADO</h3>
            <p style="margin: 0 0 20px 0; font-size: 1.3em;">Se registraron <strong>${rightClickCount}</strong> intentos de clic derecho</p>
            
            <div style="
                background: rgba(255,0,0,0.2);
                padding: 20px;
                border-radius: 15px;
                margin: 20px 0;
                border: 1px solid #ff4444;
            ">
                <p style="color: #ffeb3b; font-size: 1.5em; margin: 0 0 10px 0;">
                    ⏱️ Tiempo restante: <span id="countdown" style="color: #ff4444; font-weight: bold;">60</span>s
                </p>
                <div id="progress-bar" style="
                    width: 100%;
                    height: 8px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 4px;
                    overflow: hidden;
                ">
                    <div id="progress-fill" style="
                        height: 100%;
                        background: linear-gradient(90deg, #ff4444, #ffeb3b);
                        width: 100%;
                        transition: width 1s linear;
                    "></div>
                </div>
            </div>
            
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin: 20px 0;">
                <p style="margin: 0; font-size: 0.95em; line-height: 1.4;">
                    <strong>Nota:</strong> Si eres un usuario legítimo, por favor espera. 
                    El clic derecho está deshabilitado para proteger el contenido de este sitio.
                </p>
            </div>
        </div>
        
        <style>
            @keyframes lockPulse {
                0%, 100% { box-shadow: 0 0 50px #ff0000; }
                50% { box-shadow: 0 0 80px #ff0000; }
            }
            @keyframes rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    overlay.style.display = 'flex';
    
    // Countdown de 60 segundos
    let countdown = 60;
    const countdownElement = document.getElementById('countdown');
    const progressFill = document.getElementById('progress-fill');
    
    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdownElement) {
            countdownElement.textContent = countdown;
        }
        if (progressFill) {
            progressFill.style.width = `${(countdown / 60) * 100}%`;
        }
        
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            overlay.style.display = 'none';
            rightClickCount = 0;
            console.log("🔓 Sitio desbloqueado - Contador de clics derechos reseteado");
        }
    }, 1000);
}

// Cerrar advertencia
function closeWarning() {
    const overlay = document.getElementById('protection-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// Hacer funciones globales
window.closeWarning = closeWarning;

// Activar protecciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ Sistema de protección con contador de clics derechos activado");
    
    // 1. BLOQUEAR CLIC DERECHO Y CONTAR
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        e.stopPropagation();
        incrementRightClickCount();
        return false;
    });

    // 2. OTRAS PROTECCIONES (sin contador específico)
    document.addEventListener('keydown', function(e) {
        let blocked = false;
        
        // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, etc.
        if (e.key === 'F12' || 
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
            (e.ctrlKey && (e.key === 'u' || e.key === 's'))) {
            e.preventDefault();
            blocked = true;
        }

        if (blocked) {
            // Silencioso - solo prevenir la acción
            return false;
        }
    });

    // 3. DESACTIVAR SELECCIÓN
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    // 4. APLICAR ESTILOS DE PROTECCIÓN
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
            -webkit-touch-callout: none !important;
            -webkit-tap-highlight-color: transparent !important;
        }
        
        ::selection { background: transparent !important; }
        ::-moz-selection { background: transparent !important; }
        
        img { 
            pointer-events: none !important; 
            -webkit-user-drag: none !important;
        }
    `;
    document.head.appendChild(style);

    console.log(`🔒 Sistema activo - Advertencia en intento: ${warningAt}, Bloqueo en intento: ${maxRightClicks} (Reset: ${resetTime/1000}s)`);
});

// Mostrar configuración actual
console.log(`⚙️ Configuración: Advertencia en intento ${warningAt}, Bloqueo en intento ${maxRightClicks}, Reset cada ${resetTime/1000} segundos`);