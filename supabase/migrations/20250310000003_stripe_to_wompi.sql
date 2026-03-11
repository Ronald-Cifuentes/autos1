-- Migración: Stripe -> Wompi
-- Renombra columnas de Stripe a Wompi para pagos (solo si las tablas existen)

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'reservations') THEN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'reservations' AND column_name = 'stripe_payment_intent_id') THEN
      ALTER TABLE reservations RENAME COLUMN stripe_payment_intent_id TO wompi_transaction_id;
    ELSIF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'reservations' AND column_name = 'wompi_transaction_id') THEN
      ALTER TABLE reservations ADD COLUMN wompi_transaction_id TEXT;
    END IF;
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'payments') THEN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'payments' AND column_name = 'stripe_payment_intent_id') THEN
      ALTER TABLE payments RENAME COLUMN stripe_payment_intent_id TO wompi_transaction_id;
    ELSIF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'payments' AND column_name = 'wompi_transaction_id') THEN
      ALTER TABLE payments ADD COLUMN wompi_transaction_id TEXT UNIQUE;
    END IF;
  END IF;
END $$;
