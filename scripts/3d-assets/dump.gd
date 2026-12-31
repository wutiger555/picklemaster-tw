extends SceneTree
# 在 pickle-gang 專案裡跑：ATHLETE_DUMP=<輸出資料夾> godot --headless --path . -s dump.gd
var OUT := OS.get_environment("ATHLETE_DUMP").path_join("")
const CLIPS := ["ready_base","ready_loop","ready_net","fh_dink","bh1_dink","bh2_dink","fh_dink_wide","fh_drive","fh_power","bh2_drive","bh1_slice","fh_drop","serve_volley","serve_drop","fh_return","fh_volley","bh_volley","bh2_volley","fh_reset","bh_reset","erne","atp","smash","fh_lob","bh_lob","fh_speedup","split_step","shuffle_l","shuffle_r","half_volley","win_fist","paddle_tap","idle","walk"]
var man := {}
func tex(v: Texture2D, n: String) -> String:
	var im: Image = v.get_image(); if im.is_compressed(): im.decompress()
	im.clear_mipmaps(); im.convert(Image.FORMAT_RGBA8); im.save_png(OUT+n+".png"); return n
func put(n: String, a) -> Dictionary:
	var f := FileAccess.open(OUT+n+".bin", FileAccess.WRITE)
	f.store_buffer(a.to_byte_array()); f.close()
	return {"f": n, "n": a.size(), "t": type_string(typeof(a))}
func val(v, n):
	if v is Texture2D: return {"tex": tex(v, n)}
	if v is Color: return [v.r, v.g, v.b, v.a]
	if v is Vector2: return [v.x, v.y]
	if v is Vector4: return [v.x, v.y, v.z, v.w]
	if v is Array or v is PackedVector3Array or v is PackedVector4Array or v is PackedColorArray:
		return Array(v).map(func(q): return val(q, n))
	if v is Vector3: return [v.x, v.y, v.z]
	return v
func mesh(tag: String, m: ArrayMesh, only: Array) -> Array:
	var out := []
	for s in m.get_surface_count():
		var id := "%s_%d" % [tag, s]
		var A := m.surface_get_arrays(s); var d := {"name": m.surface_get_name(s), "arr": {}, "mat": {}, "bs": {}}
		var mt := m.surface_get_material(s) as ShaderMaterial
		d.shader = mt.shader.resource_path.get_file()
		for u in mt.shader.get_shader_uniform_list():
			var v = mt.get_shader_parameter(u.name)
			if v != null: d.mat[u.name] = val(v, id + "_" + u.name)
		for i in A.size(): if A[i] != null: d.arr[str(i)] = put("%s_a%d" % [id, i], A[i])
		var B := m.surface_get_blend_shape_arrays(s)
		for b in B.size(): d.bs[String(m.get_blend_shape_name(b))] = put("%s_b%d" % [id, b], B[b][0])
		out.append(d)
	return out
func xf(t: Transform3D) -> Array:
	var q := t.basis.get_rotation_quaternion(); return [t.origin.x, t.origin.y, t.origin.z, q.x, q.y, q.z, q.w]
func _init():
	for k in ["m", "f"]:
		var s: Node = load("res://assets/athlete/pro/%s.scn" % k).instantiate()
		var sk: Skeleton3D = s.get_node("Skeleton"); var R := {"meshes": {}, "bones": [], "clips": {}}
		for i in sk.get_bone_count(): R.bones.append({"n": sk.get_bone_name(i), "p": sk.get_bone_parent(i), "rest": xf(sk.get_bone_rest(i)), "g": xf(sk.get_bone_global_rest(i))})
		for n in ["face", "hair", "body", "gear"]:
			var mi: MeshInstance3D = sk.get_node(n); var me := mi.mesh as ArrayMesh
			if me == null: me = load("res://assets/athlete/pro/m_hair_comma.res"); tex(me.get_meta("scalp"), "m_scalp")
			R.meshes[n] = mesh(k + "_" + n, me, [])
			if mi.skin:
				var b := []; for j in mi.skin.get_bind_count(): b.append([String(mi.skin.get_bind_name(j)), mi.skin.get_bind_bone(j), xf(mi.skin.get_bind_pose(j))])
				
				R.meshes[n + "_skin"] = b
		R.meshes.paddle = mesh(k + "_paddle", s.get_node("paddle").mesh, [])
		for w in (['court','club','night'] if k == 'm' else ['court','night','arrive']):
			var wm: ArrayMesh = load('res://assets/athlete/pro/%s_wear_%s.res' % [k, w]); R.meshes['body_' + w] = mesh(k + '_body_' + w, wm, []); R.meshes['gear_' + w] = mesh(k + '_gear_' + w, wm.get_meta('gear'), [])
		var info: Dictionary = sk.get_meta("info"); R.floor = info.floor; R.twist = info.twist; R.h = info.h
		var lib: AnimationLibrary = load("res://assets/athlete/pro/%s_clips.res" % k); var li: Dictionary = lib.get_meta("info"); R.anim_bones = li.bones; R.corr = li.corr; R.ntw = li.twist; R.nface = li.face
		for c in CLIPS:
			var a := lib.get_animation(c); var m: Dictionary = a.get_meta("m"); var F := int(m.frames)
			var rot := PackedFloat32Array(); var pel := PackedFloat32Array(); var feet := PackedFloat32Array(m.feet)
			for f in F:
				var t := f / 60.0; var p: Vector3 = a.position_track_interpolate(0, t); pel.append_array([p.x, p.y, p.z])
				for b in li.bones.size(): var q: Quaternion = a.rotation_track_interpolate(b + 1, t); rot.append_array([q.x, q.y, q.z, q.w])
			var id := "%s_c_%s" % [k, c]
			R.clips[c] = {"F": F, "hit": m.hit, "loop": m.loop, "grip": xf(m.grip), "sweet": val(m.get("sweet", Vector3.ZERO), ""), "hand": m.get("hand", ""), "keys": m.keys(), "rot": put(id + "_r", rot), "pel": put(id + "_p", pel), "feet": put(id + "_f", feet), "tw": put(id + "_t", PackedFloat32Array(m.tw)), "cw": put(id + "_w", PackedFloat32Array(m.cw)), "face": put(id + "_e", PackedFloat32Array(m.face))}
		man[k] = R
	var o := FileAccess.open(OUT + "man.json", FileAccess.WRITE); o.store_string(JSON.stringify(man)); o.close(); print("ok"); quit()
