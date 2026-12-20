-- ABC Industries Business Command Centre - foundational schema
-- Apply to a NEW Supabase project after reviewing. This migration is additive.
create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text not null default 'Asia/Kolkata',
  currency_code char(3) not null default 'INR',
  financial_year_start_month smallint not null default 4 check (financial_year_start_month between 1 and 12),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, is_active boolean not null default true, created_at timestamptz not null default now(),
  unique (organization_id, name), unique (id, organization_id)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete restrict,
  department_id uuid, full_name text not null, role text not null default 'department_head'
    check (role in ('owner','general_manager','sales','production_manager','finance','hr_admin','department_head')),
  is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  foreign key (department_id, organization_id) references public.departments(id, organization_id)
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_code text not null, company_name text not null, contact_person text, designation text, phone text, email text,
  billing_address text, shipping_address text, gstin text, industry text, category text, status text not null default 'active',
  credit_days integer not null default 0 check (credit_days >= 0), notes text, created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (organization_id, customer_code), unique (id, organization_id)
);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  supplier_code text not null, name text not null, contact_person text, phone text, email text, address text, gstin text,
  payment_terms text, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (organization_id, supplier_code), unique (id, organization_id)
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  lead_code text not null, prospect_name text not null, contact_person text, phone text, email text, source text,
  enquiry_date date not null default current_date, requirement text, estimated_value numeric(14,2) not null default 0 check (estimated_value >= 0),
  status text not null default 'new' check (status in ('new','contacted','qualified','quotation','negotiation','won','lost')),
  follow_up_date date, lost_reason text, assigned_to uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (organization_id, lead_code), unique (id, organization_id)
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  quotation_number text not null, customer_id uuid not null, quotation_date date not null default current_date, valid_until date,
  subtotal numeric(14,2) not null default 0, discount_amount numeric(14,2) not null default 0, tax_amount numeric(14,2) not null default 0,
  total_amount numeric(14,2) not null default 0, status text not null default 'draft', terms text, created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  foreign key (customer_id, organization_id) references public.customers(id, organization_id), unique (organization_id, quotation_number), unique (id, organization_id)
);
create table if not exists public.quotation_items (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  quotation_id uuid not null, description text not null, specification text, quantity numeric(14,3) not null check (quantity > 0),
  unit text not null default 'Nos', unit_price numeric(14,2) not null check (unit_price >= 0), tax_rate numeric(6,3) not null default 0,
  line_total numeric(14,2) not null default 0, foreign key (quotation_id, organization_id) references public.quotations(id, organization_id) on delete cascade
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  order_number text not null, customer_id uuid not null, quotation_id uuid, customer_po_reference text, order_date date not null default current_date,
  delivery_deadline date, priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  status text not null default 'confirmed', subtotal numeric(14,2) not null default 0, tax_amount numeric(14,2) not null default 0,
  total_value numeric(14,2) not null default 0, payment_terms text, notes text, created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  foreign key (customer_id, organization_id) references public.customers(id, organization_id),
  foreign key (quotation_id, organization_id) references public.quotations(id, organization_id),
  unique (organization_id, order_number), unique (id, organization_id)
);
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  order_id uuid not null, product_name text not null, specification text, quantity numeric(14,3) not null check (quantity > 0),
  unit text not null default 'Nos', unit_price numeric(14,2) not null check (unit_price >= 0), tax_rate numeric(6,3) not null default 0,
  line_total numeric(14,2) not null default 0, foreign key (order_id, organization_id) references public.orders(id, organization_id) on delete cascade
);

create table if not exists public.machines (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  machine_code text not null, name text not null, category text, department_id uuid, capacity numeric(14,3), capacity_unit text,
  operating_hours numeric(8,2) not null default 8, status text not null default 'available' check (status in ('available','running','maintenance','breakdown','inactive')),
  is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  foreign key (department_id, organization_id) references public.departments(id, organization_id), unique (organization_id, machine_code), unique (id, organization_id)
);

create table if not exists public.production_jobs (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  job_number text not null, order_id uuid not null, department_id uuid, machine_id uuid, product_name text not null,
  planned_quantity numeric(14,3) not null check (planned_quantity > 0), produced_quantity numeric(14,3) not null default 0,
  accepted_quantity numeric(14,3) not null default 0, rejected_quantity numeric(14,3) not null default 0, rework_quantity numeric(14,3) not null default 0,
  status text not null default 'pending', planned_start date, expected_completion date, actual_completion date, labour_hours numeric(10,2) not null default 0,
  production_cost numeric(14,2) not null default 0, remarks text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  foreign key (order_id, organization_id) references public.orders(id, organization_id),
  foreign key (department_id, organization_id) references public.departments(id, organization_id),
  foreign key (machine_id, organization_id) references public.machines(id, organization_id), unique (organization_id, job_number)
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  item_code text not null, name text not null, category text not null, unit text not null, opening_quantity numeric(14,3) not null default 0,
  minimum_quantity numeric(14,3) not null default 0, reorder_quantity numeric(14,3) not null default 0, average_unit_cost numeric(14,2) not null default 0,
  location text, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (organization_id, item_code), unique (id, organization_id)
);
create table if not exists public.inventory_transactions (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  item_id uuid not null, transaction_type text not null check (transaction_type in ('receipt','issue','return','adjustment','transfer')),
  quantity_delta numeric(14,3) not null check (quantity_delta <> 0), unit_cost numeric(14,2) not null default 0,
  reference_type text, reference_id uuid, notes text, created_by uuid references public.profiles(id), created_at timestamptz not null default now(),
  foreign key (item_id, organization_id) references public.inventory_items(id, organization_id)
);

create table if not exists public.quality_inspections (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  inspection_number text not null, order_id uuid not null, production_job_id uuid references public.production_jobs(id), inspection_type text not null,
  inspected_quantity numeric(14,3) not null check (inspected_quantity >= 0), accepted_quantity numeric(14,3) not null default 0,
  rejected_quantity numeric(14,3) not null default 0, rework_quantity numeric(14,3) not null default 0,
  status text not null default 'pending', rejection_reason text, inspected_at timestamptz not null default now(), inspected_by uuid references public.profiles(id),
  foreign key (order_id, organization_id) references public.orders(id, organization_id), unique (organization_id, inspection_number)
);

create table if not exists public.dispatches (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  dispatch_number text not null, order_id uuid not null, dispatch_date date not null default current_date, quantity numeric(14,3) not null check (quantity > 0),
  transporter text, vehicle_number text, eway_bill_number text, challan_number text, lr_number text, freight_charges numeric(14,2) not null default 0,
  delivery_status text not null default 'prepared', proof_of_delivery_url text, created_at timestamptz not null default now(),
  foreign key (order_id, organization_id) references public.orders(id, organization_id), unique (organization_id, dispatch_number)
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  expense_number text not null, expense_date date not null default current_date, category text not null, description text,
  amount numeric(14,2) not null check (amount >= 0), vendor_name text, cost_center text, order_id uuid, source_document_url text,
  approved_by uuid references public.profiles(id), created_by uuid references public.profiles(id), created_at timestamptz not null default now(),
  foreign key (order_id, organization_id) references public.orders(id, organization_id), unique (organization_id, expense_number)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, message text not null, severity text not null default 'info' check (severity in ('info','warning','critical')),
  reference_type text, reference_id uuid, assigned_to uuid references public.profiles(id), read_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references public.profiles(id), action text not null, table_name text not null, record_id uuid,
  old_values jsonb, new_values jsonb, ip_address inet, created_at timestamptz not null default now()
);

create index if not exists idx_customers_org_name on public.customers(organization_id, company_name);
create index if not exists idx_orders_org_status_due on public.orders(organization_id, status, delivery_deadline);
create index if not exists idx_orders_customer on public.orders(customer_id);
create index if not exists idx_production_org_status on public.production_jobs(organization_id, status, expected_completion);
create index if not exists idx_inventory_tx_item_date on public.inventory_transactions(item_id, created_at desc);
create index if not exists idx_notifications_org_created on public.notifications(organization_id, created_at desc);
create index if not exists idx_expenses_org_date on public.expenses(organization_id, expense_date desc);

-- SECURITY DEFINER helper avoids recursive RLS evaluation when policies look up a user's profile.
create or replace function public.current_user_organization_id()
returns uuid language sql stable security definer set search_path = public
as $$ select organization_id from public.profiles where id = auth.uid() and is_active = true limit 1 $$;
revoke all on function public.current_user_organization_id() from public;
grant execute on function public.current_user_organization_id() to authenticated;

-- RLS is enabled on all tenant-owned business tables. Access is scoped to the signed-in user's organization.
do $$ declare t text; begin
  foreach t in array array['departments','profiles','customers','suppliers','leads','quotations','quotation_items','orders','order_items','machines','production_jobs','inventory_items','inventory_transactions','quality_inspections','dispatches','expenses','notifications','audit_logs'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists tenant_select on public.%I', t);
    execute format('create policy tenant_select on public.%I for select to authenticated using (organization_id = public.current_user_organization_id())', t);
    execute format('drop policy if exists tenant_insert on public.%I', t);
    execute format('create policy tenant_insert on public.%I for insert to authenticated with check (organization_id = public.current_user_organization_id())', t);
    execute format('drop policy if exists tenant_update on public.%I', t);
    execute format('create policy tenant_update on public.%I for update to authenticated using (organization_id = public.current_user_organization_id()) with check (organization_id = public.current_user_organization_id())', t);
    execute format('drop policy if exists tenant_delete on public.%I', t);
    execute format('create policy tenant_delete on public.%I for delete to authenticated using (organization_id = public.current_user_organization_id())', t);
  end loop;
end $$;

alter table public.organizations enable row level security;
drop policy if exists organization_member_read on public.organizations;
create policy organization_member_read on public.organizations for select to authenticated using (id = public.current_user_organization_id());

-- IMPORTANT: This schema is a starting foundation. Add role/department permission checks,
-- controlled financial workflows, immutable audit triggers, and storage policies before production use.
