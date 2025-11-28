
const LOGIC_APP_URL = "https://prod-03.spaincentral.logic.azure.com:443/workflows/c00953defa8c48bd85a7c996bd0ed968/triggers/When_an_HTTP_request_is_received/paths/invoke?api-version=2016-10-01&sp=%2Ftriggers%2FWhen_an_HTTP_request_is_received%2Frun&sv=1.0&sig=LLqjeZFvtBvD8Ld6p1dVDfr8aunYnkN2pL7efut4OuM";

export const sendSubscriptionConfirmation = async (email, subscriptionData) => {
    const municipios = subscriptionData.municipios.map(m => m.name).join(', ') || 'Ninguno';
    const polenes = subscriptionData.polenes.join(', ') || 'Ninguno';
    const airCompounds = subscriptionData.airCompounds.join(', ') || 'Ninguno';

    const htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 20px;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3);"><tr><td style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); padding: 40px 30px; text-align: center;"><div style="background: rgba(255,255,255,0.2); border-radius: 50%; width: 80px; height: 80px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg></div><h1 style="margin: 0; color: white; font-size: 28px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">✅ ¡Suscripción Confirmada!</h1><p style="margin: 10px 0 0; color: rgba(255,255,255,0.95); font-size: 16px;">Bienvenido a Aire Madrid</p></td></tr><tr><td style="padding: 40px 30px;"><p style="margin: 0 0 25px; color: #333; font-size: 16px; line-height: 1.6;">Hola,</p><p style="margin: 0 0 25px; color: #555; font-size: 15px; line-height: 1.7;">Tu suscripción a las alertas de <strong style="color: #667eea;">Aire Madrid</strong> se ha creado exitosamente. A partir de ahora recibirás notificaciones según tus preferencias.</p><div style="background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%); border-left: 4px solid #4caf50; padding: 20px; border-radius: 8px; margin-bottom: 30px;"><p style="margin: 0 0 8px; color: #2E7D32; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">📋 Tu Configuración</p><table width="100%" cellpadding="8" cellspacing="0"><tr><td style="color: #666; font-size: 14px; padding-bottom: 8px;">📍 Municipios:</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px; padding-bottom: 8px;">${municipios}</td></tr><tr><td style="color: #666; font-size: 14px; padding-bottom: 8px;">🌸 Polen:</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px; padding-bottom: 8px;">${polenes}</td></tr><tr><td style="color: #666; font-size: 14px;">🌫️ Contaminantes:</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px;">${airCompounds}</td></tr></table></div><div style="background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%); border-radius: 12px; padding: 20px; margin-bottom: 25px;"><p style="margin: 0 0 8px; color: #1565C0; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">💡 ¿Qué sigue?</p><p style="margin: 0; color: #0D47A1; font-size: 15px; line-height: 1.6;">Recibirás alertas automáticas cuando se detecten niveles elevados en las zonas que has seleccionado. Puedes modificar tus preferencias o darte de baja en cualquier momento.</p></div><p style="margin: 0; color: #666; font-size: 14px; line-height: 1.6;">Gracias por confiar en <strong style="color: #667eea;">Aire Madrid</strong>. ¡Respira tranquilo!</p></td></tr><tr><td style="background: #f8f9fa; padding: 25px 30px; text-align: center; border-top: 1px solid #e0e0e0;"><p style="margin: 0 0 8px; color: #999; font-size: 12px;">© 2025 Aire Madrid Project</p><p style="margin: 0; color: #999; font-size: 11px;">Sistema de Monitorización de Calidad del Aire y Polen</p></td></tr></table></td></tr></table></body></html>`;

    try {
        const response = await fetch(LOGIC_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                html_content: htmlContent
            })
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return true;
    } catch (error) {
        console.error("Failed to send subscription confirmation email:", error);
        // No lanzamos el error para que no afecte el flujo principal
        return false;
    }
};

export const sendUnsubscriptionConfirmation = async (email) => {
    const htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 20px;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3);"><tr><td style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 40px 30px; text-align: center;"><div style="background: rgba(255,255,255,0.2); border-radius: 50%; width: 80px; height: 80px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg></div><h1 style="margin: 0; color: white; font-size: 28px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">👋 Suscripción Cancelada</h1><p style="margin: 10px 0 0; color: rgba(255,255,255,0.95); font-size: 16px;">Lamentamos verte partir</p></td></tr><tr><td style="padding: 40px 30px;"><p style="margin: 0 0 25px; color: #333; font-size: 16px; line-height: 1.6;">Hola,</p><p style="margin: 0 0 25px; color: #555; font-size: 15px; line-height: 1.7;">Tu suscripción a las alertas de <strong style="color: #667eea;">Aire Madrid</strong> ha sido cancelada exitosamente.</p><div style="background: linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%); border-left: 4px solid #ff9800; padding: 20px; border-radius: 8px; margin-bottom: 30px;"><p style="margin: 0 0 8px; color: #E65100; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">✅ Confirmación de Baja</p><p style="margin: 0; color: #BF360C; font-size: 15px; line-height: 1.6;">Ya no recibirás más alertas de calidad del aire o niveles de polen. Todas tus preferencias han sido eliminadas de nuestro sistema.</p></div><div style="background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%); border-radius: 12px; padding: 20px; margin-bottom: 25px;"><p style="margin: 0 0 8px; color: #1565C0; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">💙 ¿Cambias de opinión?</p><p style="margin: 0; color: #0D47A1; font-size: 15px; line-height: 1.6;">Si en algún momento quieres volver a recibir alertas, puedes suscribirte nuevamente en cualquier momento. Estaremos encantados de tenerte de vuelta.</p></div><p style="margin: 0; color: #666; font-size: 14px; line-height: 1.6;">Gracias por haber confiado en <strong style="color: #667eea;">Aire Madrid</strong>. ¡Cuídate!</p></td></tr><tr><td style="background: #f8f9fa; padding: 25px 30px; text-align: center; border-top: 1px solid #e0e0e0;"><p style="margin: 0 0 8px; color: #999; font-size: 12px;">© 2025 Aire Madrid Project</p><p style="margin: 0; color: #999; font-size: 11px;">Sistema de Monitorización de Calidad del Aire y Polen</p></td></tr></table></td></tr></table></body></html>`;

    try {
        const response = await fetch(LOGIC_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                html_content: htmlContent
            })
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return true;
    } catch (error) {
        console.error("Failed to send unsubscription confirmation email:", error);
        // No lanzamos el error para que no afecte el flujo principal
        return false;
    }
};

export const sendTestAlertEmail = async (email, subscriptionData) => {
    // Seleccionar aleatoriamente datos del usuario
    const selectedMunicipio = subscriptionData.municipios.length > 0
        ? subscriptionData.municipios[Math.floor(Math.random() * subscriptionData.municipios.length)].name
        : "Madrid Centro";

    const selectedPolen = subscriptionData.polenes.length > 0
        ? subscriptionData.polenes[Math.floor(Math.random() * subscriptionData.polenes.length)]
        : "Olivo";

    const selectedAirCompound = subscriptionData.airCompounds.length > 0
        ? subscriptionData.airCompounds[Math.floor(Math.random() * subscriptionData.airCompounds.length)]
        : "Partículas <2.5nm";

    // Generar valores aleatorios
    const airLevel = Math.floor(Math.random() * 100 + 20);
    const pollenLevel = Math.floor(Math.random() * 400 + 50);
    const levels = ["Bajo", "Medio", "Alto"];
    const alertLevel = levels[Math.floor(Math.random() * levels.length)];

    const colorMap = {
        "Bajo": "#4caf50",
        "Medio": "#ff9800",
        "Alto": "#f44336"
    };
    const gradientMap = {
        "Bajo": "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
        "Medio": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "Alto": "linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%)"
    };

    const color = colorMap[alertLevel];
    const gradient = gradientMap[alertLevel];
    const eventId = `AQM-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const now = new Date();
    const timestamp = now.toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });

    // Generar datos adicionales de polen
    const pollenTypes = subscriptionData.polenes.length > 0 ? subscriptionData.polenes : ["Gramíneas", "Olivo", "Plátano de paseo"];
    const pollenData = pollenTypes.slice(0, 3).map(type => {
        const level = Math.floor(Math.random() * 400 + 20);
        const badge = level < 100 ? "Bajo" : level < 250 ? "Medio" : "Alto";
        const badgeColor = level < 100 ? "#81C784" : level < 250 ? "#FFB74D" : "#E57373";
        return { type, level, badge, badgeColor };
    });

    const recommendations = {
        "Bajo": "¡Perfecto para actividades al aire libre! La calidad del aire es excelente.",
        "Medio": "Los grupos sensibles deben reducir el esfuerzo prolongado al aire libre.",
        "Alto": "<strong>Evita el ejercicio al aire libre prolongado.</strong> Mantén las ventanas cerradas."
    };

    const htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 20px;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3);"><tr><td style="background: ${gradient}; padding: 40px 30px; text-align: center;"><div style="background: rgba(255,255,255,0.2); border-radius: 50%; width: 80px; height: 80px; margin: 0 auto 20px;"></div><h1 style="margin: 0; color: white; font-size: 28px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">⚠️ Alerta de Calidad del Aire</h1><p style="margin: 10px 0 0; color: rgba(255,255,255,0.95); font-size: 16px;">Nivel ${alertLevel} Detectado</p></td></tr><tr><td style="padding: 40px 30px;"><p style="margin: 0 0 25px; color: #555; font-size: 15px; line-height: 1.7;">Se ha detectado un nivel <strong style="color: ${color};">${alertLevel}</strong> en tu zona (<strong>${selectedMunicipio}</strong>).</p><table width="100%" cellpadding="0" cellspacing="0" style="background: #f8f9fa; border-radius: 12px; overflow: hidden; margin-bottom: 25px;"><tr><td style="padding: 25px;"><p style="margin: 0 0 12px; color: #333; font-weight: 600; font-size: 14px;">🌫️ Calidad del Aire</p><table width="100%" cellpadding="8" cellspacing="0"><tr><td style="color: #666; font-size: 13px;">📅 Fecha</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px;">${timestamp}</td></tr><tr><td colspan="2" style="border-top: 1px solid #e0e0e0; padding: 4px 0;"></td></tr><tr><td style="color: #666; font-size: 13px;">🔖 ID</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px; font-family: monospace;">${eventId}</td></tr><tr><td colspan="2" style="border-top: 1px solid #e0e0e0; padding: 4px 0;"></td></tr><tr><td style="color: #666; font-size: 13px;">🌡️ Contaminante</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px;">${selectedAirCompound}</td></tr><tr><td colspan="2" style="border-top: 1px solid #e0e0e0; padding: 4px 0;"></td></tr><tr><td style="color: #666; font-size: 13px;">📊 Nivel</td><td style="color: ${color}; font-weight: 700; text-align: right; font-size: 16px;">${airLevel} μg/m³</td></tr></table></td></tr></table><table width="100%" cellpadding="0" cellspacing="0" style="background: #FFF9C4; border-radius: 12px; overflow: hidden; margin-bottom: 25px; border: 2px solid #FBC02D;"><tr><td style="padding: 25px;"><p style="margin: 0 0 12px; color: #F57F17; font-weight: 600; font-size: 14px;">🌸 Niveles de Polen</p><table width="100%" cellpadding="6" cellspacing="0">${pollenData.map((p, i) => `<tr><td style="color: #666; font-size: 13px;">${p.type}</td><td style="text-align: right;"><span style="background: ${p.badgeColor}; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">${p.badge}</span></td><td style="color: #666; text-align: right; font-size: 13px;">${p.level} granos/m³</td></tr>${i < pollenData.length - 1 ? '<tr><td colspan="3" style="border-top: 1px solid #F0E68C; padding: 2px 0;"></td></tr>' : ''}`).join('')}</table></td></tr></table><div style="background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%); border-radius: 12px; padding: 20px; margin-bottom: 25px;"><p style="margin: 0 0 8px; color: #1565C0; font-weight: 600; font-size: 13px;">💡 RECOMENDACIÓN</p><p style="margin: 0; color: #0D47A1; font-size: 15px; line-height: 1.6;">${recommendations[alertLevel]}</p></div><p style="margin: 0; color: #666; font-size: 14px;">Gracias por usar <strong style="color: #667eea;">Aire Madrid</strong>.</p></td></tr><tr><td style="background: #f8f9fa; padding: 25px 30px; text-align: center; border-top: 1px solid #e0e0e0;"><p style="margin: 0; color: #999; font-size: 12px;">© 2025 Aire Madrid Project</p></td></tr></table></td></tr></table></body></html>`;

    try {
        const response = await fetch(LOGIC_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                html_content: htmlContent
            })
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return true;
    } catch (error) {
        console.error("Failed to send test alert email:", error);
        throw error;
    }
};

export const sendTestEmail = async (email) => {
    const levels = [
        { name: "Bajo", color: "#4caf50", gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
        { name: "Medio", color: "#ff9800", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
        { name: "Alto", color: "#f44336", gradient: "linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%)" }
    ];

    const pollutants = [
        { name: "PM2.5", fullName: "Partículas PM2.5", value: Math.floor(Math.random() * 60 + 20) },
        { name: "Ozono", fullName: "Ozono Troposférico", value: Math.floor(Math.random() * 80 + 100) },
        { name: "NO₂", fullName: "Dióxido de Nitrógeno", value: Math.floor(Math.random() * 40 + 15) }
    ];

    const zones = ["Madrid Centro", "Las Rozas", "Alcobendas", "Getafe", "Alcalá de Henares"];

    const level = levels[Math.floor(Math.random() * levels.length)];
    const pollutant = pollutants[Math.floor(Math.random() * pollutants.length)];
    const zone = zones[Math.floor(Math.random() * zones.length)];
    const eventId = `AQM-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const now = new Date();
    const timestamp = now.toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });

    const recommendations = {
        "Bajo": "¡Perfecto para actividades al aire libre! La calidad del aire es excelente. Disfruta sin restricciones de parques, ejercicio y actividades outdoor.",
        "Medio": "Los grupos sensibles (niños, ancianos, personas con problemas respiratorios) deben reducir el esfuerzo prolongado al aire libre.",
        "Alto": "<strong>Evita el ejercicio al aire libre prolongado.</strong> Mantén las ventanas cerradas y usa aire acondicionado con filtro. Las personas sensibles deben permanecer en interiores."
    };

    const htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 20px;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3);"><tr><td style="background: ${level.gradient}; padding: 40px 30px; text-align: center;"><div style="background: rgba(255,255,255,0.2); border-radius: 50%; width: 80px; height: 80px; margin: 0 auto 20px;"></div><h1 style="margin: 0; color: white; font-size: 28px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">⚠️ Alerta de Calidad del Aire</h1><p style="margin: 10px 0 0; color: rgba(255,255,255,0.95); font-size: 16px;">Nivel ${level.name} Detectado</p></td></tr><tr><td style="padding: 40px 30px;"><p style="margin: 0 0 25px; color: #555; font-size: 15px; line-height: 1.7;">Se ha detectado un nivel <strong style="color: ${level.color};">${level.name}</strong> de ${pollutant.fullName} en tu zona (<strong>${zone}</strong>).</p><table width="100%" cellpadding="0" cellspacing="0" style="background: #f8f9fa; border-radius: 12px; overflow: hidden; margin-bottom: 30px;"><tr><td style="padding: 25px;"><table width="100%" cellpadding="8" cellspacing="0"><tr><td style="color: #666; font-size: 13px;">📅 Fecha</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px;">${timestamp}</td></tr><tr><td colspan="2" style="border-top: 1px solid #e0e0e0; padding: 4px 0;"></td></tr><tr><td style="color: #666; font-size: 13px;">🔖 ID</td><td style="color: #333; font-weight: 600; text-align: right; font-size: 14px; font-family: monospace;">${eventId}</td></tr><tr><td colspan="2" style="border-top: 1px solid #e0e0e0; padding: 4px 0;"></td></tr><tr><td style="color: #666; font-size: 13px;">📊 Nivel</td><td style="color: ${level.color}; font-weight: 700; text-align: right; font-size: 16px;">${pollutant.value} μg/m³</td></tr></table></td></tr></table><div style="background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%); border-radius: 12px; padding: 20px; margin-bottom: 25px;"><p style="margin: 0 0 8px; color: #1565C0; font-weight: 600; font-size: 13px;">💡 RECOMENDACIÓN</p><p style="margin: 0; color: #0D47A1; font-size: 15px; line-height: 1.6;">${recommendations[level.name]}</p></div><p style="margin: 0; color: #666; font-size: 14px;">Gracias por usar <strong style="color: #667eea;">Aire Madrid</strong>.</p></td></tr><tr><td style="background: #f8f9fa; padding: 25px 30px; text-align: center; border-top: 1px solid #e0e0e0;"><p style="margin: 0; color: #999; font-size: 12px;">© 2025 Aire Madrid Project</p></td></tr></table></td></tr></table></body></html>`;

    try {
        const response = await fetch(LOGIC_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                html_content: htmlContent
            })
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return true;
    } catch (error) {
        console.error("Failed to send email:", error);
        throw error;
    }
};
