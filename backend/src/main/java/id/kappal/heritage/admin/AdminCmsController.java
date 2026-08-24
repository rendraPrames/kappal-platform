package id.kappal.heritage.admin;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminCmsController {
	private final JdbcTemplate jdbc;

	public AdminCmsController(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	@GetMapping("/overview")
	public Map<String, Object> overview() {
		return Map.of("generations", jdbc.queryForObject("select count(*) from generations", Long.class), "members",
				jdbc.queryForObject("select count(*) from members", Long.class), "memories",
				jdbc.queryForObject("select count(*) from memories where published = true", Long.class), "founders",
				jdbc.queryForObject("select count(*) from organization_founders", Long.class));
	}

	@GetMapping("/content")
	public List<Map<String, Object>> content() {
		return jdbc
				.queryForList("select content_key, content_value, updated_at from site_content order by content_key");
	}

	@PutMapping("/content/{key}")
	public Map<String, Object> updateContent(@PathVariable String key, @RequestBody Map<String, Object> body) {
		String value = String.valueOf(body.getOrDefault("value", ""));
		int changed = jdbc.update("update site_content set content_value=?, updated_at=now() where content_key=?",
				value, key);
		if (changed == 0) {
			jdbc.update("insert into site_content(content_key, content_value) values(?,?)", key, value);
		}
		return Map.of("contentKey", key, "value", value);
	}

	@GetMapping("/generations")
	public List<Map<String, Object>> generations() {
		return jdbc.queryForList(
				"select id, generation_number, name, code, slug, year, meaning, description, korum_name, wakorum_name, emblem_url, cover_image_url from generations order by generation_number desc nulls last, year desc nulls last, name");
	}

	@PostMapping("/generations")
	public Map<String, Object> createGeneration(@RequestBody Map<String, Object> body) {
		UUID id = UUID.randomUUID();
		String name = text(body, "name");
		String code = text(body, "code");
		String slug = slug(text(body, "slug").isBlank() ? name : text(body, "slug"));
		jdbc.update(
				"insert into generations(id,name,code,slug,year,meaning,description,emblem_url,cover_image_url) values(?,?,?,?,?,?,?,?,?)",
				id, name, code, slug, intOrNull(body.get("year")), text(body, "meaning"), text(body, "description"),
				text(body, "emblemUrl"), text(body, "coverImageUrl"));
		return jdbc.queryForMap(
				"select id, generation_number, name, code, slug, year, meaning, description, korum_name, wakorum_name, emblem_url, cover_image_url from generations where id=?",
				id);
	}

	@PutMapping("/generations/{id}")
	public Map<String, Object> updateGeneration(@PathVariable UUID id, @RequestBody Map<String, Object> body) {
		jdbc.update(
				"update generations set name=?, code=?, slug=?, year=?, meaning=?, description=?, korum_name=?, wakorum_name=?, emblem_url=?, cover_image_url=?, updated_at=now() where id=?",
				text(body, "name"), text(body, "code"), slug(text(body, "slug")), intOrNull(body.get("year")),
				text(body, "meaning"), text(body, "description"), text(body, "korumName"), text(body, "wakorumName"),
				text(body, "emblemUrl"), text(body, "coverImageUrl"), id);
		return jdbc.queryForMap(
				"select id, generation_number, name, code, slug, year, meaning, description, korum_name, wakorum_name, emblem_url, cover_image_url from generations where id=?",
				id);
	}

	@DeleteMapping("/generations/{id}")
	public Map<String, Object> deleteGeneration(@PathVariable UUID id) {
		try {
			jdbc.update("delete from generations where id=?", id);
			return Map.of("deleted", true);
		} catch (Exception ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.CONFLICT,
					"Angkatan masih memiliki anggota atau data terkait.");
		}
	}

	@GetMapping("/members")
	public List<Map<String, Object>> members() {
		return jdbc.queryForList(
				"select m.id,m.full_name,m.slug,m.forest_prefix,m.forest_sequence,m.generation_code,m.generation_position,m.membership_status,m.bio,m.profile_image_url,m.city,m.profession,m.is_public,m.joined_at,g.name generation_name,g.slug generation_slug from members m join generations g on g.id=m.generation_id order by m.forest_sequence asc");
	}

	@PostMapping("/members")
	public Map<String, Object> createMember(@RequestBody Map<String, Object> body) {
		UUID id = UUID.randomUUID();
		String generationIdRaw = text(body, "generationId");
		String fullName = text(body, "fullName");
		String forestNumber = text(body, "forestSequence");
		if (generationIdRaw.isBlank() || fullName.isBlank() || forestNumber.isBlank()) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST,
					"Nama lengkap, nomor rimba, dan angkatan wajib diisi.");
		}
		UUID generationId;
		try {
			generationId = UUID.fromString(generationIdRaw);
		} catch (IllegalArgumentException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Angkatan tidak valid.");
		}
		String slug = slug(text(body, "slug").isBlank() ? fullName : text(body, "slug"));
		Map<String, Object> gen;
		try {
			gen = jdbc.queryForMap("select code from generations where id=?", generationId);
		} catch (org.springframework.dao.EmptyResultDataAccessException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Angkatan tidak ditemukan.");
		}
		try {
			jdbc.update(
					"insert into members(id,generation_id,full_name,slug,forest_prefix,forest_sequence,generation_code,generation_position,membership_status,bio,profile_image_url,city,profession,is_public,joined_at) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
					id, generationId, fullName, slug, defaultText(body, "forestPrefix", "K"),
					forestNumber,
					String.valueOf(gen.get("code")),
					defaultText(body, "generationPosition", "MEMBER"), defaultText(body, "membershipStatus", "ALUMNI"),
					text(body, "bio"), text(body, "profileImageUrl"), text(body, "city"), text(body, "profession"),
					booleanValue(body.get("publicProfile"), true), dateOrNull(body.get("joinedAt")));
		} catch (org.springframework.dao.DataIntegrityViolationException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.CONFLICT,
					"Nomor rimba atau data anggota sudah digunakan.");
		}
		return jdbc.queryForMap(
				"select m.*,g.name generation_name from members m join generations g on g.id=m.generation_id where m.id=?",
				id);
	}

	@PutMapping("/members/{id}")
	public Map<String, Object> updateMember(@PathVariable UUID id, @RequestBody Map<String, Object> body) {
		String generationIdRaw = text(body, "generationId");
		String fullName = text(body, "fullName");
		String forestNumber = text(body, "forestSequence");
		if (generationIdRaw.isBlank() || fullName.isBlank() || forestNumber.isBlank()) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST,
					"Nama lengkap, nomor rimba, dan angkatan wajib diisi.");
		}
		UUID generationId;
		try {
			generationId = UUID.fromString(generationIdRaw);
		} catch (IllegalArgumentException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Angkatan tidak valid.");
		}
		Map<String, Object> gen;
		try {
			gen = jdbc.queryForMap("select code from generations where id=?", generationId);
		} catch (org.springframework.dao.EmptyResultDataAccessException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.BAD_REQUEST, "Angkatan tidak ditemukan.");
		}
		try {
			jdbc.update(
					"update members set generation_id=?,full_name=?,slug=?,forest_prefix=?,forest_sequence=?,generation_code=?,generation_position=?,membership_status=?,bio=?,profile_image_url=?,city=?,profession=?,is_public=?,joined_at=?,updated_at=now() where id=?",
					generationId, fullName, slug(text(body, "slug").isBlank() ? fullName : text(body, "slug")), defaultText(body, "forestPrefix", "K"),
					forestNumber,
					String.valueOf(gen.get("code")),
					defaultText(body, "generationPosition", "MEMBER"), defaultText(body, "membershipStatus", "ALUMNI"),
					text(body, "bio"), text(body, "profileImageUrl"), text(body, "city"), text(body, "profession"),
					booleanValue(body.get("publicProfile"), true), dateOrNull(body.get("joinedAt")), id);
		} catch (org.springframework.dao.DataIntegrityViolationException ex) {
			throw new AdminApiException(org.springframework.http.HttpStatus.CONFLICT,
					"Nomor rimba atau data anggota sudah digunakan.");
		}
		return jdbc.queryForMap(
				"select m.*,g.name generation_name from members m join generations g on g.id=m.generation_id where m.id=?",
			id);
	}

	@DeleteMapping("/members/{id}")
	public Map<String, Object> deleteMember(@PathVariable UUID id) {
		jdbc.update("delete from members where id=?", id);
		return Map.of("deleted", true);
	}

	@GetMapping("/memories")
	public List<Map<String, Object>> memories() {
		return jdbc.queryForList(
				"select m.id,m.title,m.slug,m.excerpt,m.story,m.event_date,m.location,m.cover_image_url,m.visibility,m.published,g.name generation_name,g.id generation_id from memories m left join generations g on g.id=m.generation_id order by m.event_date desc nulls last,m.title");
	}

	@PostMapping("/memories")
	public Map<String, Object> createMemory(@RequestBody Map<String, Object> body) {
		UUID id = UUID.randomUUID();
		String title = text(body, "title");
		String slug = slug(text(body, "slug").isBlank() ? title : text(body, "slug"));
		UUID gen = uuidOrNull(body.get("generationId"));
		jdbc.update(
				"insert into memories(id,generation_id,title,slug,excerpt,story,event_date,location,cover_image_url,visibility,published) values(?,?,?,?,?,?,?,?,?,?,?)",
				id, gen, title, slug, text(body, "excerpt"), text(body, "story"), dateOrNull(body.get("eventDate")),
				text(body, "location"), text(body, "coverImageUrl"), defaultText(body, "visibility", "PUBLIC"),
				booleanValue(body.get("published"), true));
		return jdbc.queryForMap(
				"select id,title,slug,excerpt,story,event_date,location,cover_image_url,visibility,published,generation_id from memories where id=?",
				id);
	}

	@PutMapping("/memories/{id}")
	public Map<String, Object> updateMemory(@PathVariable UUID id, @RequestBody Map<String, Object> body) {
		jdbc.update(
				"update memories set generation_id=?,title=?,slug=?,excerpt=?,story=?,event_date=?,location=?,cover_image_url=?,visibility=?,published=?,updated_at=now() where id=?",
				uuidOrNull(body.get("generationId")), text(body, "title"), slug(text(body, "slug")),
				text(body, "excerpt"), text(body, "story"), dateOrNull(body.get("eventDate")), text(body, "location"),
				text(body, "coverImageUrl"), defaultText(body, "visibility", "PUBLIC"),
				booleanValue(body.get("published"), true), id);
		return jdbc.queryForMap(
				"select id,title,slug,excerpt,story,event_date,location,cover_image_url,visibility,published,generation_id from memories where id=?",
				id);
	}

	@DeleteMapping("/memories/{id}")
	public Map<String, Object> deleteMemory(@PathVariable UUID id) {
		jdbc.update("delete from memories where id=?", id);
		return Map.of("deleted", true);
	}

	@GetMapping("/founders")
	public List<Map<String, Object>> founders() {
		return jdbc.queryForList(
				"select id,full_name,nickname,role_label,group_name,sort_order from organization_founders order by sort_order asc nulls last, full_name");
	}

	@PostMapping("/founders")
	public Map<String, Object> createFounder(@RequestBody Map<String, Object> body) {
		UUID id = UUID.randomUUID();
		jdbc.update(
				"insert into organization_founders(id,full_name,nickname,role_label,group_name,sort_order) values(?,?,?,?,?,?)",
				id, text(body, "fullName"), text(body, "nickname"),
				defaultText(body, "roleLabel", "Instruktur / Pendiri"), defaultText(body, "groupName", "Elang Rimba"),
				intOrNull(body.get("sortOrder")));
		return jdbc.queryForMap(
				"select id,full_name,nickname,role_label,group_name,sort_order from organization_founders where id=?",
				id);
	}

	@PutMapping("/founders/{id}")
	public Map<String, Object> updateFounder(@PathVariable UUID id, @RequestBody Map<String, Object> body) {
		jdbc.update(
				"update organization_founders set full_name=?,nickname=?,role_label=?,group_name=?,sort_order=?,updated_at=now() where id=?",
				text(body, "fullName"), text(body, "nickname"), defaultText(body, "roleLabel", "Instruktur / Pendiri"),
				defaultText(body, "groupName", "Elang Rimba"), intOrNull(body.get("sortOrder")), id);
		return jdbc.queryForMap(
				"select id,full_name,nickname,role_label,group_name,sort_order from organization_founders where id=?",
				id);
	}

	@DeleteMapping("/founders/{id}")
	public Map<String, Object> deleteFounder(@PathVariable UUID id) {
		jdbc.update("delete from organization_founders where id=?", id);
		return Map.of("deleted", true);
	}

	private static String text(Map<String, Object> b, String k) {
		Object v = b.get(k);
		return v == null ? "" : String.valueOf(v).trim();
	}

	private static String defaultText(Map<String, Object> b, String k, String d) {
		String s = text(b, k);
		return s.isBlank() ? d : s;
	}

	private static Integer intOrNull(Object v) {
		if (v == null || String.valueOf(v).isBlank()) {
			return null;
		}
		return Integer.valueOf(String.valueOf(v));
	}


	private static boolean booleanValue(Object v, boolean d) {
		return v == null ? d : Boolean.parseBoolean(String.valueOf(v));
	}

	private static LocalDate dateOrNull(Object v) {
		return v == null || String.valueOf(v).isBlank() ? null : LocalDate.parse(String.valueOf(v));
	}

	private static UUID uuidOrNull(Object v) {
		return v == null || String.valueOf(v).isBlank() ? null : UUID.fromString(String.valueOf(v));
	}

	private static String slug(String raw) {
		return raw.toLowerCase().trim().replaceAll("[^a-z0-9]+", "-").replaceAll("^-+|-+$", "");
	}
}
