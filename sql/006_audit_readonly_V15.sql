-- CSI | KƆGƆJI V1.5 - AUDIT READ ONLY
-- Exécuter séparément les SELECT dans Supabase SQL Editor.
-- Aucun changement de schéma ou de données.
SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY table_name;
SELECT table_name,column_name,data_type,is_nullable FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name,ordinal_position;
SELECT tablename,rowsecurity,forcerowsecurity FROM pg_tables WHERE schemaname='public' ORDER BY tablename;
SELECT tablename,policyname,roles,cmd,qual,with_check FROM pg_policies WHERE schemaname='public' ORDER BY tablename,policyname;
