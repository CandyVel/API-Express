const verificarAdmin = (req, res, next) => {
  if (!req.usuario) {
    return res.status(401).json({
      mensaje: "Usuario no autenticado"
    });
  }

  if (req.usuario.rol !== "administrador") {
    return res.status(403).json({
      mensaje: "Acceso denegado. Solo administradores"
    });
  }

  next();
};

export default verificarAdmin;