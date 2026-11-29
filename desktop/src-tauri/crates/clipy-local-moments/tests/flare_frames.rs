use clipy_local_moments::{plan_rules, Input, MomentSource};
use serde_json::json;

fn flare_frame(before: f64, after: f64) -> Option<(u64, f64, f64)> {
    let input: Input = serde_json::from_value(json!({
        "durationMs": 4000,
        "transcript": [],
        "capture": { "x": 0, "y": 0, "width": 200, "height": 200 },
        "interactions": [
            { "kind": "move", "time_ms": 0, "x": before, "y": 40 },
            { "kind": "key_down", "time_ms": 500, "key_code": 59 },
            { "kind": "move", "time_ms": 2990, "x": after, "y": 40 },
            { "kind": "key_up", "time_ms": 3000, "key_code": 59 }
        ]
    }))
    .unwrap();
    plan_rules(&input)
        .moments
        .into_iter()
        .find(|m| m.source == MomentSource::Flare)
        .map(|m| (m.frame_at_ms, m.x.unwrap(), m.y.unwrap()))
}

#[test]
fn later_motion_does_not_relocate_or_hide_a_flare_frame() {
    assert_eq!(flare_frame(40.0, 180.0), Some((2880, 0.2, 0.2)));
    assert_eq!(flare_frame(40.0, 240.0), Some((2880, 0.2, 0.2)));
    assert_eq!(flare_frame(240.0, 40.0), None);
}
