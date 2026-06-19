INSERT INTO supplier (name, "taxId", country, address, "contactEmail")
VALUES
  (
    'Supplier A',
    '12345678-1',
    'Chile',
    'Av. Providencia 1234, Santiago',
    'suppliera@mail.cl'
  ),
  (
    'Supplier B',
    '12345678-2',
    'China',
    'Nanshan District, Beijing',
    'supplierb@mail.com'
  ),
  (
    'Supplier C',
    '12345678-3',
    'Japón',
    '100 Oni, Tokio',
    'supplierc@mail.com'
  )
ON CONFLICT ("taxId") DO NOTHING;