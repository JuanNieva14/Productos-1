import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { crearProducto } from "./ProductoServicio";

export default function AgregarProducto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    disponible: true,
    descripcion: "",
    categoria: "",      
    stock: "",          
    fechaVencimiento: "" 
  });

  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  async function manejarEnvio(e) {
    e.preventDefault();
    setGuardando(true);
    try {
      await crearProducto(formulario);
      setMensaje({ tipo: "success", texto: "✅ Producto creado correctamente." });
      setFormulario({
        nombre: "",
        precio: "",
        disponible: true,
        descripcion: "",
        categoria: "",
        stock: "",
        fechaVencimiento: ""
      });
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || String(e) });
    } finally {
      setGuardando(false);
    }
  }

  function limpiar() {
    setFormulario({
      nombre: "",
      precio: "",
      disponible: true,
      descripcion: "",
      categoria: "",
      stock: "",
      fechaVencimiento: ""
    });
    setMensaje(null);
  }

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col>
          <h3 className="mb-0 text-primary">Agregar Producto</h3>
          <small className="text-muted">Complete todos los campos del producto</small>
        </Col>
      </Row>

      <Row>
        <Col md={12}>
          {mensaje && (
            <Alert
              variant={mensaje.tipo}
              onClose={() => setMensaje(null)}
              dismissible
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          )}

          <Form
            onSubmit={manejarEnvio}
            className="border rounded p-4 bg-light shadow-sm"
          >
            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="nombre">
                <Form.Label className="fw-bold">Nombre</Form.Label>
                <Form.Control
                  type="text"
                  value={formulario.nombre}
                  placeholder="Ej: Teclado"
                  onChange={(e) =>
                    setFormulario({ ...formulario, nombre: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="precio">
                <Form.Label className="fw-bold">Precio</Form.Label>
                <Form.Control
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  value={formulario.precio}
                  placeholder="0"
                  onChange={(e) =>
                    setFormulario({ ...formulario, precio: e.target.value })
                  }
                />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="disponible">
                <Form.Check
                  type="switch"
                  label="Disponible"
                  checked={formulario.disponible}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      disponible: e.target.checked,
                    })
                  }
                />
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="stock">
                <Form.Label className="fw-bold">Stock</Form.Label>
                <Form.Control
                  type="number"
                  value={formulario.stock}
                  placeholder="Cantidad en inventario"
                  onChange={(e) =>
                    setFormulario({ ...formulario, stock: e.target.value })
                  }
                />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="categoria">
                <Form.Label className="fw-bold">Categoría</Form.Label>
                <Form.Select
                  value={formulario.categoria}
                  onChange={(e) =>
                    setFormulario({ ...formulario, categoria: e.target.value })
                  }
                >
                  <option value="">Seleccione...</option>
                  <option value="tecnologia">Tecnología</option>
                  <option value="hogar">Hogar</option>
                  <option value="ropa">Ropa</option>
                  <option value="otros">Otros</option>
                </Form.Select>
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="fechaVencimiento">
                <Form.Label className="fw-bold">Fecha de Vencimiento</Form.Label>
                <Form.Control
                  type="date"
                  value={formulario.fechaVencimiento}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      fechaVencimiento: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} controlId="descripcion">
                <Form.Label className="fw-bold">Descripción</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={formulario.descripcion}
                  placeholder="Detalles del producto (opcional)"
                  onChange={(e) =>
                    setFormulario({ ...formulario, descripcion: e.target.value })
                  }
                />
              </Form.Group>
            </Row>

            <div className="d-flex gap-2">
              <Button type="submit" variant="success" disabled={guardando}>
                {guardando ? "Guardando..." : "Agregar"}
              </Button>
              <Button
                variant="outline-danger"
                type="button"
                onClick={limpiar}
                disabled={guardando}
              >
                Limpiar
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}
