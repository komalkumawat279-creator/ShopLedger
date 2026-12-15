'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

test('CURRENT BEHAVIOUR: qty 1 is accepted when sellable stock is exactly 1', function () {
  const product = { id: 1, name: 'Last unit', stock: 1, reserved: 0 };

  assert.deepEqual(inventory.check([product], [{ id: 1, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: qty 2 is rejected when sellable stock is 1', function () {
  const product = { id: 1, name: 'Last unit', stock: 1, reserved: 0 };

  assert.equal(inventory.check([product], [{ id: 1, qty: 2 }]).ok, false);
});

test('CURRENT BEHAVIOUR: qty 0 is accepted when sellable stock is 1', function () {
  const product = { id: 1, name: 'Last unit', stock: 1, reserved: 0 };

  assert.deepEqual(inventory.check([product], [{ id: 1, qty: 0 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: qty 1 is accepted with stock 4 and reserved 3', function () {
  const product = { id: 1, name: 'Reserved stock', stock: 4, reserved: 3 };

  assert.equal(inventory.getSellableStock(product), 1);
  assert.equal(inventory.check([product], [{ id: 1, qty: 1 }]).ok, true);
});

test('REGRESSION: exactly the remaining sellable quantity is accepted, but more is rejected', function () {
  const product = { id: 1, name: 'Reserved stock', stock: 4, reserved: 3 };

  assert.deepEqual(inventory.check([product], [{ id: 1, qty: 1 }]), { ok: true });
  assert.equal(inventory.check([product], [{ id: 1, qty: 2 }]).ok, false);
});

test('CURRENT BEHAVIOUR: reserve then cancel a pending order restores stock', function () {
  const product = {
    id: 7,
    sku: 'TEA-007',
    name: 'Test Tea',
    hsn: '0902',
    price: 140,
    stock: 4,
    reserved: 3
  };
  const item = {
    id: product.id,
    sku: product.sku,
    name: product.name,
    hsn: product.hsn,
    price: product.price,
    qty: 1
  };
  const db = {
    products: [product],
    orders: [{
      id: 42,
      status: 'pending',
      paymentMode: 'cash',
      customerId: null,
      items: [item],
      total: 140
    }]
  };

  const beforeOrder = { stock: product.stock, reserved: product.reserved };
  inventory.reserve(db.products, [item]);
  const afterReserve = { stock: product.stock, reserved: product.reserved };

  const result = orders.cancel(db, 42, 'characterization');
  const afterCancel = { stock: product.stock, reserved: product.reserved };

  assert.equal(result.ok, true);
  assert.deepEqual(beforeOrder, { stock: 4, reserved: 3 });
  assert.deepEqual(afterReserve, { stock: 3, reserved: 3 });
  assert.deepEqual(afterCancel, { stock: 4, reserved: 3 });
});

test('REGRESSION: cancelling a pending order restores its items exactly once', function () {
  const product = {
    id: 7,
    sku: 'TEA-007',
    name: 'Test Tea',
    hsn: '0902',
    price: 140,
    stock: 4,
    reserved: 3
  };
  const item = {
    id: product.id,
    sku: product.sku,
    name: product.name,
    hsn: product.hsn,
    price: product.price,
    qty: 1
  };
  const db = {
    products: [product],
    orders: [{
      id: 43,
      status: 'pending',
      paymentMode: 'cash',
      customerId: null,
      items: [item],
      total: 140
    }]
  };
  const beforeOrder = { stock: product.stock, reserved: product.reserved };

  inventory.reserve(db.products, [item]);
  const afterReserve = { stock: product.stock, reserved: product.reserved };
  const result = orders.cancel(db, 43, 'regression');
  const afterCancel = { stock: product.stock, reserved: product.reserved };
  const repeatedCancel = orders.cancel(db, 43, 'regression again');
  const afterRepeatedCancel = { stock: product.stock, reserved: product.reserved };

  assert.deepEqual(beforeOrder, { stock: 4, reserved: 3 });
  assert.deepEqual(afterReserve, { stock: 3, reserved: 3 });
  assert.equal(result.ok, true);
  assert.deepEqual(afterCancel, beforeOrder);
  assert.equal(repeatedCancel.ok, false);
  assert.deepEqual(afterRepeatedCancel, beforeOrder);
});
