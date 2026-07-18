insert into public.categories (slug, name_en, name_zh) values
  ('humanoid', 'Humanoid robots', '人形机器人'),
  ('amr-agv', 'AMR / AGV', 'AMR / AGV 移动机器人'),
  ('cobots', 'Cobots & robot arms', '协作机器人 / 机械臂'),
  ('service', 'Service robots', '服务机器人')
on conflict (slug) do update set name_en = excluded.name_en, name_zh = excluded.name_zh;
