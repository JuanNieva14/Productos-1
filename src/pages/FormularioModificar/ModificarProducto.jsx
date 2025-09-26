import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import { obtenerProducto, guardarProducto } from "./ProductoServicio";

export default function ModificarProducto() {
  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    disponible: true,
    descripcion: "",
    categoria: "",
    stock: "",
    fechaVencimiento: "",
  });

  function limpiar() {
    setFormulario({
      nombre: "",
      precio: "",
      disponible: true,
      descripcion: "",
      categoria: "",
      stock: "",
      fechaVencimiento: "",
    });
    setMensaje(null);
    setProductoId("");
  }

  async function buscar() {
    try {
      const data = await obtenerProducto(productoId);
      setFormulario(data);
      setMensaje(null);
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || String(e) });
    }
  }

  async function guardar() {
    setGuardando(true);

    try {
      await guardarProducto(productoId, formulario);
      setMensaje({ tipo: "success", texto: "✅ Producto guardado correctamente." });
      limpiar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || String(e) });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col>
          <h3 className="mb-0 text-primary">Modificar Producto</h3>
          <small className="text-muted">
            Busca un producto existente e introduce los nuevos datos
          </small>
        </Col>
      </Row>

      <div className="border rounded p-3 bg-light shadow-sm mb-3">
        <Row>
          <Col md={11}>
            <Form.Group controlId="productoId">
              <Form.Control
                type="text"
                placeholder="Id del producto"
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col md={1}>
            <Button variant="info" onClick={buscar} disabled={!productoId}>
              Buscar
            </Button>
          </Col>
        </Row>
      </div>

      {mensaje && (
        <Row>
          <Col md={12}>
            <Alert
              variant={mensaje.tipo}
              onClose={() => setMensaje(null)}
              dismissible
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          </Col>
        </Row>
      )}

      <Row className="mt-3">
        <Col md={12}>
          <Form className="border rounded p-4 bg-light shadow-sm">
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
                    setFormulario({
                      ...formulario,
                      descripcion: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Row>

            <div className="d-flex gap-2">
              <Button onClick={guardar} variant="success" disabled={guardando}>
                {guardando ? "Guardando..." : "Guardar"}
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
