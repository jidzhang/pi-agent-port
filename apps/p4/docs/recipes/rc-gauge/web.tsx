// The gauge plugin on the page: the interface group's heading (the owner's), the manual meter registered.
import { defineFacet, Translations } from "@dc99-tech/p4/v1";
import { BuildIcon, interfaceHeading, thingPage } from "@dc99-tech/p4/v1/web";
import { ManualMeter, MeterV1 } from "./contract.ts";
import { messages } from "./messages.ts";

export default defineFacet((_host, self) => {
	interfaceHeading(self, MeterV1, { title: messages.message("meter"), Icon: BuildIcon });
	thingPage(self, ManualMeter, { title: messages.message("manual"), Icon: BuildIcon, views: [] });
	self.contribute(Translations, messages.translations);
});
