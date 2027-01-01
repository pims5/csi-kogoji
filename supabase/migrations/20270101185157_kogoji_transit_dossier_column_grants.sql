-- Remove table-level UPDATE and retain only editable business columns.
-- Identity, tenant ownership and timestamps are protected by the trigger.
revoke update on public.transit_dossiers from authenticated;
grant update (
  reference, client_reference, operation_type, goods_description,
  package_count, gross_weight_kg, origin_country_code, destination_country_code,
  customs_declaration_reference, customs_status, dossier_status
) on public.transit_dossiers to authenticated;
